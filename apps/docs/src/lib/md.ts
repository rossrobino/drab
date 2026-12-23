import { codeControls } from "./code-controls";
import { uniqueHeadings } from "./unique-headings";
import { type Options, Processor } from "@robino/md";
import { highlighter } from "@robino/md/highlight";
import langAstro from "@shikijs/langs/astro";
import langBash from "@shikijs/langs/bash";
import langHtml from "@shikijs/langs/html";
import langSvelte from "@shikijs/langs/svelte";
import langTs from "@shikijs/langs/ts";
import langTsx from "@shikijs/langs/tsx";
import langVue from "@shikijs/langs/vue";
import { Schema } from "ovr";

export const options: Options = {
	highlighter: highlighter({
		langs: [
			langHtml,
			langTs,
			langBash,
			langTsx,
			langSvelte,
			langVue,
			langAstro,
		],
	}),
	plugins: [codeControls],
};

export const processor = new Processor(options);
processor.use(uniqueHeadings);

export const FrontmatterSchema = Schema.object({
	title: Schema.string().optional(),
	description: Schema.string().optional(),
});
