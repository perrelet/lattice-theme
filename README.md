# Lattice Theme

Thin adapter theme for the [Lattice](https://github.com/perrelet/digitalis-framework) WordPress framework.

This theme contains no templates, markup, or logic. WordPress handles content and request context; Lattice handles application and rendering; this theme exists because WordPress requires one.

## How it works

All requests funnel through a single entry point:

```
WordPress Request → index.php → Digitalis\App::render()
```

`App::render()` delegates to the Layout System (defined in the framework plugin) which resolves the correct Layout and Page_View based on request context, post type, and priority.

## Files

| File | Purpose |
|------|---------|
| `style.css` | Theme metadata (name, version) |
| `functions.php` | Theme supports + redirects all templates to `index.php` |
| `index.php` | Calls `App::render()` |

## Dependencies

- [Digitalis Framework](https://github.com/perrelet/digitalis-framework) plugin (provides `Digitalis\App` and the full rendering pipeline)

## Commits

```
type(scope): Brief description in imperative mood 🎭🎪🎠
```

**Types:** `feat` · `fix` · `break` · `refactor` · `style` · `doc` · `tidy` · `tweak` · `a11y` · `delete` · `rename` · `load`

**Exactly 3 emojis** that tell a punny story about the change. Find the double meaning — `Table` → furniture, `Field` → agriculture, `Post` → mail, `Hook` → fishing — and lean into it.

```
feat: Menu 🍽️📜🛎️
fix: Merge with Query_Vars 🧜‍♀️🧜‍♀️🧜‍♀️
delete: Retire Deprecated_Component ☠️⚰️🕊️
feat: Digitalis Debugger 👾🔨🕵🏻‍♂️
break: The great return of Has_WP_Post ⚰️🧛‍♂️💌
```
