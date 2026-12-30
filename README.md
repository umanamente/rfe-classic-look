# RimFactory Evolved: Classic Look

A retexture pack for [RimFactory Evolved](https://github.com/umanamente/rimfactory-evolved). It shows the machines in the look of Project RimFactory Revived, drawn again in a higher resolution.

| Folder | Content |
|---|---|
| `Mod/` | The pack. Only this folder goes to Steam |
| `Art/Machines/` | The SVG drawing of each picture |
| `Art/groups/`, `Art/lib.mjs` | The shapes that the drawings are made of |

## Change a picture

The build overwrites the SVG files, the pictures, the shaders and every `Machine.xml` in `Mod/Skin`. Change the shape in `Art/groups` and build again:

```sh
npm install
npm run build            # everything
npm run build industry   # one group
```

The build needs [Node.js](https://nodejs.org) 22 and a clone of the mod in `../RimFactoryEvolved`, or its path in the variable `MOD_PATH`. It changes some shaders of the mod for the pack.

To see the machines at work, drop the folder `Mod` on `Start.cmd` of the [Pack Studio](https://github.com/umanamente/rfe-pack-studio).

## License

[MIT](LICENSE). It covers the drawings, the pictures and the changed shaders in this repository, and not the mod. The designs follow Project RimFactory and Project RimFactory Revived, see [CREDITS.txt](Mod/CREDITS.txt).
