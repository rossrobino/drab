import {
	Announce,
	Content,
	type ContentAttributes,
	Lifecycle,
	Trigger,
	type TriggerAttributes,
} from "../base/index.js";

export interface WakeLockAttributes
	extends TriggerAttributes, ContentAttributes {
	/** Auto request wakelock when user returns to inactive tab. */
	"auto-lock"?: boolean;

	/** Set to request wakelock immediately when the element has connected. */
	locked?: boolean;
}

/** Names of the errors when the browser does not grant a request. */
const refusals = new Set([
	"NotAllowedError",
	// the page was hidden or left during the request
	"AbortError",
	"InvalidStateError",
]);

/**
 * `WakeLock` uses the
 * [WakeLock API](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API)
 * to ensure the screen does not turn off when viewing the page on supported devices.
 * Use your best judgement for when this is necessary, for example, if you have a timer
 * that needs to stay on, or you are displaying a QR code.
 *
 * - Use `content` and `swap` elements to adjust the UI based on the current state.
 * - `trigger` is disabled if not supported.
 * - WakeLock is released when the element is removed from the DOM.
 *
 * ### Attributes
 *
 * `auto-lock`
 *
 * By default, the WakeLock will be released when the tab is not active. Use the
 * `auto-lock` attribute to automatically request the WakeLock when the user views
 * the tab again.
 *
 * The browser can also refuse a request, for example in low power mode, or in Safari
 * before the user has interacted with the page. With `auto-lock`, it is requested again
 * the next time the user clicks, taps, or presses a key.
 *
 * `locked`
 *
 * WakeLock can be toggled with a `trigger`, or will be requested if the element has
 * a `locked` attribute when connected. The attribute is then updated to match the
 * current state, it is removed if the request is refused.
 */
export class WakeLock extends Lifecycle(Trigger(Content(Announce()))) {
	/** The current lock, `null` if the screen is not locked. */
	#wakeLock: WakeLockSentinel | null = null;

	/** The request in progress, `null` if there is none or it has been canceled. */
	#pending: Promise<WakeLockSentinel> | null = null;

	/**
	 * If the screen should be locked, even if it currently is not. For example, when
	 * the tab is not visible, or the request was refused.
	 */
	#wanted = false;

	/** If the UI shows that the screen is locked. */
	#active = false;

	constructor() {
		super();
	}

	/** If the WakeLock API is supported on the user's device. */
	#wakeLockSupported() {
		return "wakeLock" in navigator;
	}

	/**
	 * the `auto-lock` attribute controls whether an active WakeLock should be restored when navigating back to
	 *  the page.
	 */
	get #autoLock() {
		return this.hasAttribute("auto-lock");
	}

	/** Updates the `locked` attribute, and the UI if it does not show the state. */
	#update(active: boolean) {
		// could be set in the HTML without being locked
		this.toggleAttribute("locked", active);

		if (this.#active === active) return;

		this.#active = active;
		this.announce(`screen wake lock ${active ? "activated" : "deactivated"}`);
		this.swap(false);
	}

	/**
	 * Requests WakeLock on the current page.
	 *
	 * @returns A promise that rejects if the browser refuses the request.
	 */
	async request() {
		if (this.#wakeLock) return;

		if (!this.#wakeLockSupported() || document.visibilityState !== "visible") {
			this.#update(false);
			return;
		}

		// share the request in progress so there is only ever one lock
		const pending = (this.#pending ??= navigator.wakeLock.request("screen"));

		let wakeLock: WakeLockSentinel;

		try {
			wakeLock = await pending;
		} catch (e) {
			if (this.#pending === pending) {
				this.#pending = null;
				this.#update(false);
			}

			throw e;
		}

		if (this.#pending === pending) {
			this.#pending = null;
			this.#lock(wakeLock);
		} else if (this.#wakeLock !== wakeLock) {
			// released or removed while waiting
			await wakeLock.release();
		}
	}

	/** Requests WakeLock without a caller to handle the browser refusing it. */
	async #requestOrIgnore() {
		try {
			await this.request();
		} catch (e) {
			if (!(e instanceof DOMException && refusals.has(e.name))) throw e;
		}
	}

	#lock(wakeLock: WakeLockSentinel) {
		this.#wakeLock = wakeLock;
		this.#wanted = true;

		// also released by the browser, for example when the tab is not visible
		wakeLock.addEventListener("release", () => {
			if (this.#wakeLock === wakeLock) this.#wakeLock = null;

			// already replaced, or about to be
			if (this.#wakeLock || this.#pending) return;

			if (!this.#autoLock || !this.isConnected) this.#wanted = false;

			this.#update(false);
		});

		this.#update(true);
	}

	/** Releases the current lock, and cancels the request in progress. */
	async #unlock() {
		const wakeLock = this.#wakeLock;

		// set first, another could be requested before this one is released
		this.#wakeLock = null;
		this.#pending = null;

		// otherwise updated by the `release` event
		if (!wakeLock) this.#update(false);

		await wakeLock?.release();
	}

	/** Releases the WakeLock, it is not requested again by `auto-lock`. */
	async release() {
		this.#wanted = false;
		await this.#unlock();
	}

	override mount() {
		if (this.hasAttribute("locked")) this.#wanted = true;

		// lock on mount if `locked`, or if moved before it could be locked
		if (this.#wanted) this.#requestOrIgnore();

		this.listener(() => {
			// toggle
			if (this.#wakeLock) {
				this.release();
			} else {
				this.#requestOrIgnore();
			}
		});

		for (const trigger of this.triggers()) {
			if (!this.#wakeLockSupported() && "disabled" in trigger) {
				// disable `trigger` if not supported
				trigger.disabled = true;
			}
		}

		if (this.#autoLock) {
			const restore = () => {
				if (this.#wanted) this.#requestOrIgnore();
			};

			// The wakeLock is automatically released when the tab is not visible, and
			// can't be requested until it is, if the page was loaded in the background.
			this.safeListener("visibilitychange", restore, document);

			// The browser could have refused the last request. For example, Safari does
			// until the user has interacted with the page.
			const interact = (e: Event) => {
				// a `trigger` has its own listener, locking here first would make it unlock
				const path = e.composedPath();
				for (const trigger of this.triggers()) {
					if (path.includes(trigger)) return;
				}

				restore();
			};

			for (const type of ["click", "touchend", "keydown"] as const) {
				// `capture` in case the event is stopped
				this.safeListener(type, interact, document, {
					capture: true,
					passive: true,
				});
			}
		}
	}

	override destroy() {
		// not `release`, to lock again on `mount` if the element is being moved
		this.#unlock();
	}
}
