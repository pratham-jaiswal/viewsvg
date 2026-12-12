# ViewSVG

ViewSVG is a lightweight, mobile-friendly SVG viewer. Paste SVG markup or open a local `.svg` file to see a live preview. The preview includes zoom controls, fit-to-view, and a whole-view mode. SVG input is processed in the browser and is limited to 10 MB.

## Getting started

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Paste SVG into the source editor or choose **Open SVG** to load a file.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

Deploy the contents of `dist/` to a static host. The default Vite base path is `/`; deployments under a URL subpath may need a custom `base` in `vite.config.js`.
