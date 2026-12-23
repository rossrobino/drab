Defined in: [tablesort/index.ts:31](https://github.com/rossrobino/drab/blob/main/packages/drab/src/tablesort/index.ts#L31)

Wrap a `HTMLTableElement` in the `TableSort` element to have sortable column
headers. Set each `th` that you want to sort to the `trigger`. Set the `tbody`
element to the `content`.

The values of each cell default to the cell's `textContent`. If you would like to
provide an alternate value than what appears in the cell to sort by instead,
you can set a different value using the `data-value` attribute on the cell.

The cells will be sorted as `string` by default. If you want to provide a different
datatype `number` or `boolean`, set `data-type="number"` on the corresponding
`th`/`trigger` element. The data will be converted to the specified type before sorting.

## Constructors

<a id="constructor"></a>

### Constructor

> **new TableSort**(): `TableSort`

Defined in: [tablesort/index.ts:32](https://github.com/rossrobino/drab/blob/main/packages/drab/src/tablesort/index.ts#L32)

#### Returns

`TableSort`

#### Overrides

`Lifecycle(Trigger(Content(Announce()))).constructor`

## Properties

<a id="controller"></a>

### controller

> **controller**: `AbortController`

Defined in: [base/index.ts:23](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L23)

To clean up event listeners when the element is removed. Replaced with a
new controller if the element is added to the page again.

#### Inherited from

`Lifecycle(Trigger(Content(Announce()))).controller`

---

<a id="announcer"></a>

### announcer

> `static` **announcer**: [`Announcer`](/elements/announcer/)

Defined in: [base/index.ts:308](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L308)

A single `Announcer` element to share between all drab elements to announce
interactive changes.

#### Inherited from

`Lifecycle(Trigger(Content(Announce()))).announcer`

## Accessors

<a id="event"></a>

### event

#### Get Signature

> **get** **event**(): keyof `HTMLElementEventMap`

Defined in: [base/index.ts:136](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L136)

Event for the `trigger` to execute.

For example, set to `"mouseover"` to execute the event when the user
hovers the mouse over the `trigger`, instead of when they click it.

##### Default

```ts
"click";
```

##### Returns

keyof `HTMLElementEventMap`

#### Set Signature

> **set** **event**(`value`): `void`

Defined in: [base/index.ts:142](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L142)

##### Parameters

###### value

keyof `HTMLElementEventMap`

##### Returns

`void`

#### Inherited from

`Lifecycle(Trigger(Content(Announce()))).event`

## Methods

<a id="announce"></a>

### announce()

> **announce**(`message`): `void`

Defined in: [base/index.ts:317](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L317)

#### Parameters

##### message

`string`

message to announce to screen readers

#### Returns

`void`

#### Inherited from

`Lifecycle(Trigger(Content(Announce()))).announce`

---

<a id="connectedcallback"></a>

### connectedCallback()

> **connectedCallback**(): `void`

Defined in: [base/index.ts:81](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L81)

Called when custom element is added to the page.

#### Returns

`void`

#### Inherited from

`Lifecycle(Trigger(Content(Announce()))).connectedCallback`

---

<a id="content"></a>

### content()

#### Call Signature

> **content**\<`T`\>(`instance`): `T`

Defined in: [base/index.ts:245](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L245)

##### Type Parameters

<a id="t"></a>

###### T

`T` _extends_ `HTMLElement`

##### Parameters

###### instance

`Constructor`\<`T`\>

The instance of the desired element to validate against,
ex: `HTMLDialogElement`. Defaults to `HTMLElement`.

##### Returns

`T`

The element that matches the `content` selector.

##### Default

```ts
this.querySelector("[data-content]");
```

##### Inherited from

`Lifecycle(Trigger(Content(Announce()))).content`

#### Call Signature

> **content**(): `HTMLElement`

Defined in: [base/index.ts:246](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L246)

##### Returns

`HTMLElement`

The element that matches the `content` selector.

##### Default

```ts
this.querySelector("[data-content]");
```

##### Inherited from

`Lifecycle(Trigger(Content(Announce()))).content`

---

<a id="destroy"></a>

### destroy()

> **destroy**(): `void`

Defined in: [base/index.ts:98](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L98)

Passed into `disconnectedCallback`, since `Base` needs to run `disconnectedCallback` as well. It is overridden in each element that needs to run `disconnectedCallback`.

#### Returns

`void`

#### Inherited from

`Lifecycle(Trigger(Content(Announce()))).destroy`

---

<a id="disconnectedcallback"></a>

### disconnectedCallback()

> **disconnectedCallback**(): `void`

Defined in: [base/index.ts:101](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L101)

Called when custom element is removed from the page.

#### Returns

`void`

#### Inherited from

`Lifecycle(Trigger(Content(Announce()))).disconnectedCallback`

---

<a id="listener"></a>

### listener()

#### Call Signature

> **listener**\<`T`\>(`listener`, `options?`): `void`

Defined in: [base/index.ts:171](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L171)

When used with `Lifecycle`, the listeners are removed when the element is
removed from the page, so they should be added in `mount`.

##### Type Parameters

<a id="t-1"></a>

###### T

`T` _extends_ keyof `HTMLElementEventMap`

##### Parameters

###### listener

`Listener`\<`T`\>

Listener to attach to all of the `trigger` elements.

###### options?

`AddEventListenerOptions`

##### Returns

`void`

##### Inherited from

`Lifecycle(Trigger(Content(Announce()))).listener`

#### Call Signature

> **listener**\<`T`\>(`type`, `listener`, `options?`): `void`

Defined in: [base/index.ts:180](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L180)

##### Type Parameters

<a id="t-2"></a>

###### T

`T` _extends_ keyof `HTMLElementEventMap`

##### Parameters

###### type

`T`

Event type.

###### listener

`Listener`\<`T`\>

Listener to attach to all of the `trigger` elements.

###### options?

`AddEventListenerOptions`

##### Returns

`void`

##### Inherited from

`Lifecycle(Trigger(Content(Announce()))).listener`

---

<a id="mount"></a>

### mount()

> **mount**(): `void`

Defined in: [tablesort/index.ts:69](https://github.com/rossrobino/drab/blob/main/packages/drab/src/tablesort/index.ts#L69)

Passed into `queueMicrotask` in `connectedCallback`.
It is overridden in each component that needs to run `connectedCallback`.

The reason for this is to make these elements work better with frameworks like Svelte.
For SSR this isn't necessary, but when client side rendering, the HTML within the
custom element isn't available before `connectedCallback` is called. By waiting until
the next microtask, the HTML content is available---then for example, listeners can
be attached to elements inside.

#### Returns

`void`

#### Overrides

`Lifecycle(Trigger(Content(Announce()))).mount`

---

<a id="safelistener"></a>

### safeListener()

#### Call Signature

> **safeListener**\<`T`\>(`type`, `listener`, `element?`, `options?`): `void`

Defined in: [base/index.ts:38](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L38)

Wrapper around `addEventListener` that ensures when the element is
removed from the DOM, these event listeners are cleaned up.

##### Type Parameters

<a id="t-3"></a>

###### T

`T` _extends_ keyof `HTMLElementEventMap`

##### Parameters

###### type

`T`

Event listener type - ex: `"keydown"`

###### listener

(`this`, `event`) => `any`

Listener to add to the target.

###### element?

`HTMLElement`

###### options?

`AddEventListenerOptions`

Other options sans `signal`.

##### Returns

`void`

##### Inherited from

`Lifecycle(Trigger(Content(Announce()))).safeListener`

#### Call Signature

> **safeListener**\<`T`\>(`type`, `listener`, `document`, `options?`): `void`

Defined in: [base/index.ts:44](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L44)

Wrapper around `addEventListener` that ensures when the element is
removed from the DOM, these event listeners are cleaned up.

##### Type Parameters

<a id="t-4"></a>

###### T

`T` _extends_ keyof `DocumentEventMap`

##### Parameters

###### type

`T`

Event listener type - ex: `"keydown"`

###### listener

(`this`, `event`) => `any`

Listener to add to the target.

###### document

`Document`

###### options?

`AddEventListenerOptions`

Other options sans `signal`.

##### Returns

`void`

##### Inherited from

`Lifecycle(Trigger(Content(Announce()))).safeListener`

#### Call Signature

> **safeListener**\<`T`\>(`type`, `listener`, `window`, `options?`): `void`

Defined in: [base/index.ts:50](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L50)

Wrapper around `addEventListener` that ensures when the element is
removed from the DOM, these event listeners are cleaned up.

##### Type Parameters

<a id="t-5"></a>

###### T

`T` _extends_ keyof `WindowEventMap`

##### Parameters

###### type

`T`

Event listener type - ex: `"keydown"`

###### listener

(`this`, `event`) => `any`

Listener to add to the target.

###### window

`Window`

###### options?

`AddEventListenerOptions`

Other options sans `signal`.

##### Returns

`void`

##### Inherited from

`Lifecycle(Trigger(Content(Announce()))).safeListener`

---

<a id="swap"></a>

### swap()

> **swap**(`revert?`): `void`

Defined in: [base/index.ts:261](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L261)

Finds the `HTMLElement | HTMLTemplateElement` via the `swap` selector and
swaps `this.content()` with the content of the element found.

#### Parameters

##### revert?

`number` \| `false` = `800`

Wait time (ms) before swapping back, set to `false` to not revert.
default: `800`

#### Returns

`void`

#### Inherited from

`Lifecycle(Trigger(Content(Announce()))).swap`

---

<a id="triggers"></a>

### triggers()

#### Call Signature

> **triggers**\<`T`\>(`instance`): `NodeListOf`\<`T`\>

Defined in: [base/index.ts:152](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L152)

##### Type Parameters

<a id="t-6"></a>

###### T

`T` _extends_ `HTMLElement`

##### Parameters

###### instance

`Constructor`\<`T`\>

The instance of the desired element to validate against,
ex: `HTMLButtonElement`. Defaults to `HTMLElement`.

##### Returns

`NodeListOf`\<`T`\>

All of the elements that match the `trigger` selector.

##### Default

```ts
this.querySelectorAll("[data-trigger]");
```

##### Inherited from

`Lifecycle(Trigger(Content(Announce()))).triggers`

#### Call Signature

> **triggers**(): `NodeListOf`\<`HTMLElement`\>

Defined in: [base/index.ts:153](https://github.com/rossrobino/drab/blob/main/packages/drab/src/base/index.ts#L153)

##### Returns

`NodeListOf`\<`HTMLElement`\>

All of the elements that match the `trigger` selector.

##### Default

```ts
this.querySelectorAll("[data-trigger]");
```

##### Inherited from

`Lifecycle(Trigger(Content(Announce()))).triggers`
