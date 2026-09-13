# Scratch site

Minimal Starlight site used by CI to verify `createStarlightPlugin()` against a
real Starlight install. The plugin overrides the docs title to
"Kit Title Override"; CI builds the site and inspects `<title>` in `dist/`.
