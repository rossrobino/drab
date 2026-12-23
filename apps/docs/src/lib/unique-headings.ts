import type { MarkdownIt } from "markdown-it";

/** `id`s used by the layout. */
const reserved = ["content"];

/**
 * Adds a suffix to repeated heading `id`s, for example the "Returns" heading of
 * each method in the generated docs: `returns`, `returns-1`, `returns-2`.
 *
 * Must be applied after the `Processor` is created, since it updates the `id`s
 * set by the processor's own anchor plugin.
 */
export const uniqueHeadings = (md: MarkdownIt) => {
	md.core.ruler.push("unique_headings", (state) => {
		const used = new Set(reserved);

		for (const token of state.tokens) {
			if (token.type !== "heading_open") continue;

			const id = token.attrGet("id");
			if (!id) continue;

			let unique = String(id);
			for (let i = 1; used.has(unique); i++) unique = `${id}-${i}`;

			used.add(unique);
			token.attrSet("id", unique);
		}
	});
};
