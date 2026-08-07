# Lattice Theme

Thin adapter theme for the [LatticeWP](https://github.com/perrelet/digitalis-framework) framework.

This theme contains no templates, markup, or logic. WordPress handles content and request context; LatticeWP handles application and rendering; this theme exists because WordPress requires one.

## How it works

All requests funnel through a single entry point:

```
WordPress Request → index.php → Digitalis\App::render()
```

`App::render()` delegates to the Layout System (defined in the framework plugin) which resolves the correct Layout and Page_View based on request context, post type, and priority.

## Files

| File | Purpose |
|------|---------|
| `style.css` | Theme metadata (name, description, author, version) |
| `functions.php` | Theme supports + redirects all templates to `index.php` |
| `index.php` | Calls `App::render()` |
| `screenshot.jpg` | Theme card cover (see below) |

## Cover

The theme card shows the Utah teapot (Martin Newell, 1975) as a bare wireframe: the primordial render object, drawn before any renderer has given it a surface. That is this theme's job description. It holds the structure WordPress requires and hands every request to LatticeWP, which does the rendering.

The first cover was a WebGL shader that ran live on the themes screen. It never looked right and was retired with honours; the commit `load: Shader 👾🎨🧪` (`git show 7c9e096`) brings it back.

## Dependencies

- [LatticeWP](https://github.com/perrelet/digitalis-framework) plugin (provides `Digitalis\App` and the full rendering pipeline)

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
