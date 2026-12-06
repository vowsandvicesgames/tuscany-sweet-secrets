# Architecture rules

- Generate blog-card thumbnails through the hosted storage image transformer, restricted to mirrored cover URLs; avoid WASM source imports and preserve full-post originals.
- Remove server functions alongside retired metered features so hidden endpoints cannot continue spending credits.- Site translations live in `src/i18n` (one dictionary per language, typed against `en.ts`); translated pages are shared components in `src/components/pages` rendered by both the English route and its `/$lang/...` twin, so copy never forks per language.
- Language comes from the URL prefix only (`useLocale`), never from storage or headers, so every language has its own indexable address with hreflang links.
- Long character stories load per language through `src/i18n/stories.ts` dynamic imports, so English visitors do not download other languages.
- App emails send straight through the managed email API from each feature's own server code (`sendTemplateEmail`, or `sendLovableEmail` when a sender needs its own From name); never add a queue, a generic send endpoint or an unsubscribe page, because delivery, retries and unsubscribe are hosted for us.
