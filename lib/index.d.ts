//#region src/index.d.ts
/** Host half of the browser-only Markdown renderer plugin. */
/** Stable Cordis plugin name. */
declare const name = "dsh-better-markdown";
/**
 * Keep the host row active so the client-module registry discovers this package's `dsh.client` entry.
 */
declare function apply(): void;
//#endregion
export { apply, name };