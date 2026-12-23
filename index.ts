#!/usr/bin/env node
// Writes README.md from what is in this repository: every picture, linked to the scene that made it.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pages = { streets: 'Streets', vehicles: 'Vehicles', people: 'People', structures: 'Bridges and viaducts', parks: 'Parks, playgrounds and squares', buildings: 'Buildings', cities: 'Cities', plants: 'Plants', patterns: 'Skies, clouds, water and surfaces' };
const project = 'https://github.com/constructive-io/constructive-3d';
const starter = `${project}/blob/main/starter/scenes`;
const grid = (cells: string[]) => {
  let rows = '';
  for (let i = 0; i < cells.length; i += 3) rows += '  <tr>\n' + cells.slice(i, i + 3).map(cell => `    <td align="center" width="33%">${cell}</td>\n`).join('') + '  </tr>\n';
  return `<table>\n${rows}</table>\n\n`;
};
const pictures = (folder: string) => readdirSync(join(here, folder)).filter(file => /\.(jpg|svg)$/.test(file)).sort();

let page = `# Constructive 3D Gallery

Pictures and example scenes for [Constructive 3D](${project}). Nothing here is a model file: every
picture was rendered from the scene beside it, a text file of a few lines.

They are kept here, and not with the software, so that the software stays small to clone.

## Render one yourself

\`\`\`sh
npm install -g constructive-3d
constructive-3d render catalog/people/person.c3d --frames 0-0 --out out
\`\`\`

Rendering needs Chrome or Chromium (\`--browser <executable>\` if it is not found). \`constructive-3d check <scene>\`
says what is wrong with a scene.

Scene files declare their asset libraries with \`use @constructive-3d/<package>\`. Operator names follow
\`[ctx:][ns::]name[::ver]\`; the gallery uses short names such as \`person\` and \`surfacePattern\`.

## Example scenes

Larger scenes, each a text file of about a hundred lines. Click one to read it.

![A street in motion](scenes/street-in-motion.gif)

In \`street-in-motion\` one line, \`expr /geo/street/time "$T"\`, sets the street's people walking and its traffic driving.

`;
const about: Record<string, string> = { 'sf-four-way': 'A four-way junction in San Francisco: curb ramps, crossings, stop signs and street names', 'sf-four-way-at-sunset': 'The same junction as the sun goes down', 'sf-four-way-at-night': 'The same junction after dark, its rooms and lamps lit', 'sf-parked-block': 'A block with cars parked in the free curb, each chosen to fit its space', 'sf-curved-streets': 'A quarter with a curved avenue, a crossing and streets that end on others', 'sf-town-from-the-air': 'A grid of streets on a hill, in a town that goes on around it', 'sf-crossing': 'Standing in a San Francisco cross street, looking down the hill past the corner houses', 'sf-neighbourhood': 'A San Francisco neighbourhood: six streets joined into a grid by cross streets, on one hill', 'sf-lifted-slab': 'A sidewalk slab lifted by the root of a street oak', 'sf-planting-strip': 'A planting strip along a San Francisco curb', 'sf-from-above': 'A San Francisco street from above, its houses built from the city\'s lots', 'sf-painted-houses': 'Painted houses on a San Francisco hill', 'sf-hill-street': 'Down a San Francisco street and up the far hill', 'sf-street-oak': 'A street oak in its well, a slab lifted by its root', 'sf-after-dark': 'A San Francisco street after dark, its rooms and lamps lit', 'sf-uphill': 'Up a San Francisco hill in the early sun', 'dry-lawn': 'A lawn at the end of a dry summer', 'lawn-and-path': 'A lawn that answers to its path, its trees and a worn corner, in country that runs to far hills', 'towers-over-the-sea': 'Towering cumulus over the open sea', 'pond-in-rain': 'A garden pond in the rain', 'harbour-at-night': 'A harbour after dark, mirrored in its water', 'city-at-night': 'A town after dark', beach: 'A beach: the sea coming in to a shore', 'high-street': 'A high street at dusk', harbour: 'A harbour town', square: 'A garden square', 'street-in-motion': 'A street in motion', 'lit-windows': 'Lit windows after dark', 'town-from-outlines': 'A town from outlines', 'town-in-fog': 'A town in fog', 'after-rain': 'A street after rain', 'sea-at-dusk': 'The open sea at dusk', 'harbour-in-fog': 'A harbour in fog' };
page += grid(pictures('scenes').map(file => {
  const name = file.replace(/\.\w+$/, '');
  return `<a href="scenes/${name}.c3d"><img src="scenes/${file}" alt="${about[name] ?? name}" width="280" /></a><br /><sub>${about[name] ?? name} · <code>${name}</code></sub>`;
}));
page += `## The starter

Starter scenes from Constructive 3D, including one that moves:

![People walking](starter/walkers.gif)

The scenes are in [the starter guide](${project}/tree/main/starter).

`;
page += grid(pictures('starter').map(file => {
  const name = file.replace(/\.\w+$/, '');
  const link = name === 'crates' ? `${project}/blob/main/starter/own/crates.c3d` : `${starter}/${name}.c3d`;
  return `<a href="${link}"><img src="starter/${file}" alt="${name}" width="280" /></a><br /><sub><code>${name}</code></sub>`;
}));
page += '## The catalogue\n\nEvery kind of every asset. Each package\'s page says what each setting does.\n\n';
for (const [folder, title] of Object.entries(pages)) {
  const files = pictures(join('catalog', folder));
  page += `### ${title}\n\n[The page](${project}/blob/main/docs/${folder}/README.md) · ${files.length} pictures\n\n`;
  page += grid(files.map(file => {
    const name = file.replace(/\.\w+$/, ''), scene = `catalog/${folder}/${name}.c3d`;
    const link = existsSync(join(here, scene)) ? scene : `catalog/${folder}/${file}`;
    return `<a href="${link}"><img src="catalog/${folder}/${file}" alt="${name}" width="280" /></a><br /><sub><code>${name}</code></sub>`;
  }));
}
page += `## How this repository is kept

- \`catalog/<package>/\` is written by that package's script (\`packages/<package>/scripts/catalog.mts\`)
  in the [Constructive 3D repository](${project}). Run it with \`--render\` and set
  \`CONSTRUCTIVE3D_GALLERY\` to the path to this checkout.
  It writes each picture and its scene. Do not edit them here.
- \`starter/\` holds the pictures of the starter's scenes.
- \`readme/\` holds pictures and logos used on the project's front page.
- \`scenes/\` is for larger examples: a scene, and its picture beside it under the same name.
- \`./index.ts\` regenerates this page with Node.js 22.18 or newer.

`;
const readme = join(here, 'README.md');
const existing = readFileSync(readme, 'utf8');
const footer = existing.indexOf('\n## Credits\n');
if (footer === -1) throw new Error('README.md is missing its Credits section');
writeFileSync(readme, page + existing.slice(footer + 1));
console.log('README.md');
