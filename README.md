# RimFactory Evolved: Classic Look

A retexture pack for [RimFactory Evolved](https://github.com/umanamente/rimfactory-evolved). It shows the machines in the look of Project RimFactory Revived, drawn again in a higher resolution.

<a href="https://steamcommunity.com/sharedfiles/filedetails/?id=3866131066"><img src="Pictures/install-on-steam.png" alt="Install on Steam" width="300"></a>

![The same factory in the look of the mod and in Classic Look](Pictures/both-looks.jpg)

| | |
|---|---|
| ![Workshop](Pictures/workshop.jpg) | ![Mine](Pictures/mine.jpg) |
| ![Field and kitchen](Pictures/kitchen.jpg) | ![Ranch](Pictures/ranch.jpg) |

## Choose the look

Retexture packs need version 1.4.0 of RimFactory Evolved. Enable the pack in the mod list, select a machine and click the palette:

![The palette button in the panel of a machine](Pictures/palette-button.jpg)

The window "Machine looks" opens with this machine. Choose the pack for it, or select "All machines" at the top of the list to give the whole factory the look.

![The window Machine looks](Pictures/machine-looks.jpg)

## Folders

| Folder | Content |
|---|---|
| `Mod/` | The pack. Only this folder goes to Steam |
| `Art/Machines/`, `Art/ModIcon.svg` | The SVG drawing of each picture and of the icon |
| `Pictures/` | The screenshots on this page |
| `Art/groups/`, `Art/lib.mjs` | The shapes that the drawings are made of |

## Change a picture

The build overwrites the SVG files, the pictures, the shaders and every `Machine.xml` in `Mod/Skin`, and the icon in `Mod/About`. Change the shape in `Art/groups` and build again:

```sh
npm install
npm run build            # everything
npm run build industry   # one group
```

The build needs [Node.js](https://nodejs.org) 22 and a clone of the mod in `../RimFactoryEvolved`, or its path in the variable `MOD_PATH`. It changes some shaders of the mod for the pack.

To see the machines at work, drop the folder `Mod` on `Start.cmd` of the [Pack Studio](https://github.com/umanamente/rfe-pack-studio).

## License

[MIT](LICENSE). It covers the drawings, the pictures and the changed shaders in this repository, and not the mod. The designs follow Project RimFactory and Project RimFactory Revived, see [CREDITS.txt](Mod/CREDITS.txt).
