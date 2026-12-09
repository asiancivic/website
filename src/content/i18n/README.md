# Site copy (i18n)

Editable Markdown for each locale. The site loads these at build time via `src/i18n/messages.ts`.

```
i18n/
  en|ja|ko|th|vi|zh-hans|zh-hant|bo|sa/
    site.md          # meta, nav, footer (YAML frontmatter)
    home.md          # homepage + join affirmation (YAML)
    manifesto.md     # YAML meta + ## sections in the body
    principles.md    # YAML meta + ## items in the body
    philosophy.md    # YAML meta + intro paragraphs in the body
    participate.md   # YAML only
```

Locales are listed and shown in code order: `en`, `ja`, `ko`, `th`, `vi`, `zh-hans`, `zh-hant`, `bo`, `sa`.
`zh-hans` is Simplified Chinese; `zh-hant` is Traditional Chinese (正體中文).
`bo` is Tibetan (བོད་ཡིག); `sa` is Sanskrit (संस्कृतम्).

Edit the Markdown files directly. Keep frontmatter keys stable so pages keep working.
