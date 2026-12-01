# Lattice Theme

The theme for sites the [Lattice](https://github.com/perrelet/lattice) framework renders.

It contains no templates, markup or logic. WordPress handles content and request context; Lattice handles application and rendering; this theme exists because WordPress requires one.

## How it works

All requests funnel through a single entry point:

```
WordPress Request → index.php → Lattice\App::render()
```

`App::render()` hands the request to the framework's Layout System, which resolves the Layout and Page_View for the request context, post type and priority. When no plugin loads the framework, `index.php` answers a 503 that says so.

## Requirements

- PHP 8.2 and WordPress 6.6 or later.
- A plugin that carries Lattice 1.x (a git submodule, or Composer's `digitalis/lattice`) and declares an `App` subclass. The theme carries no framework copy of its own, and a 0.x copy from 0.4.0 on renders through it too, so a site can take the theme before its plugins move.

## Files

| File | Purpose |
|------|---------|
| `style.css` | Theme header (name, version, floors, licence) |
| `functions.php` | Theme supports; sends every template to `index.php` |
| `index.php` | Calls `App::render()` |
| `screenshot.jpg` | Theme card cover (see below) |

## Cover

The theme card shows the Utah teapot (Martin Newell, 1975) as a bare wireframe: the primordial render object, drawn before any renderer has given it a surface. That is this theme's job description. It holds the structure WordPress requires and hands every request to Lattice, which does the rendering.

The first cover was a WebGL shader that ran live on the themes screen. It never looked right and was retired with honours; the commit `load: Shader 👾🎨🧪` (`git show 7c9e096`) brings it back.

## Versions

Tagged 1.0.0 with the framework's 1.0.0, then when the theme changes. Any Lattice 1.x renders through it.

## Licence

GPL-2.0-or-later, as the framework. See [LICENSE](LICENSE).

## Commits

The framework's convention: [CONTRIBUTING.md](https://github.com/perrelet/lattice/blob/main/docs/CONTRIBUTING.md#the-sacred-art-of-the-commit-message).
