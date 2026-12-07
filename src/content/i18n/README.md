# Site copy (i18n)

Editable Markdown for each locale. The site loads these at build time via `src/i18n/messages.ts`.

```
i18n/
  en|zh|ja|ko/
    site.md          # meta, nav, footer (YAML frontmatter)
    home.md          # homepage + join affirmation (YAML)
    manifesto.md     # YAML meta + ## sections in the body
    principles.md    # YAML meta + ## items in the body
    philosophy.md    # YAML meta + intro paragraphs in the body
    participate.md   # YAML only
```

Edit the Markdown files directly. Keep frontmatter keys stable so pages keep working.
