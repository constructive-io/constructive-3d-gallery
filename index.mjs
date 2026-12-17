#!/usr/bin/env node
// Writes README.md from what is in this repository: every picture, linked to the scene that made it.
//   node index.mjs
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pages = { streets: 'Streets', vehicles: 'Vehicles', people: 'People', structures: 'Bridges and viaducts', parks: 'Parks, playgrounds and squares', buildings: 'Buildings', plants: 'Plants', patterns: 'Skies, clouds, water and surfaces' };
const starter = 'https://github.com/vim3d/vim3d/blob/master/starter/scenes';
const grid = cells => {
  let rows = '';
  for (let i = 0; i < cells.length; i += 3) rows += '  <tr>\n' + cells.slice(i, i + 3).map(cell => `    <td align="center" width="33%">${cell}</td>\n`).join('') + '  </tr>\n';
  return `<table>\n${rows}</table>\n\n`;
};
const pictures = folder => readdirSync(join(here, folder)).filter(file => /\.(jpg|svg)$/.test(file)).sort();

let page = `# Vim3D gallery

Pictures and example scenes for [Vim3D](https://github.com/vim3d/vim3d). Nothing here is a model file: every
picture was rendered from the scene beside it, a text file of a few lines.

They are kept here, and not with the software, so that the software stays small to clone.

## Render one yourself

\`\`\`sh
npm install -g vim3d
vim3d render catalog/people/person.vim3d --frames 0-0 --out out
\`\`\`

Rendering needs Chrome or Chromium (\`--browser <executable>\` if it is not found). \`vim3d check <scene>\`
says what is wrong with a scene.

## Example scenes

Larger scenes, each a text file of about a hundred lines. Click one to read it.

![A street in motion](scenes/street-in-motion.gif)

In \`street-in-motion\` one line, \`expr /geo/street/time "$T"\`, sets the street's people walking and its traffic driving.

`;
const about = { 'high-street': 'A high street at dusk', harbour: 'A harbour town', square: 'A garden square', 'street-in-motion': 'A street in motion', 'lit-windows': 'Lit windows after dark', 'town-from-outlines': 'A town from outlines' };
page += grid(pictures('scenes').map(file => {
  const name = file.replace(/\.\w+$/, '');
  return `<a href="scenes/${name}.vim3d"><img src="scenes/${file}" alt="${about[name] ?? name}" width="280" /></a><br /><sub>${about[name] ?? name} · <code>${name}</code></sub>`;
}));
page += `## The starter

Ten scenes to begin from. The last of them moves:

![People walking](starter/walkers.gif)
 The scenes are in [the starter](https://github.com/vim3d/vim3d/tree/master/starter).

`;
page += grid(pictures('starter').map(file => {
  const name = file.replace(/\.\w+$/, '');
  return `<a href="${starter}/${name}.vim3d"><img src="starter/${file}" alt="${name}" width="280" /></a><br /><sub><code>${name}</code></sub>`;
}));
page += '## The catalogue\n\nEvery kind of every asset. Each package\'s page says what each setting does.\n\n';
for (const [folder, title] of Object.entries(pages)) {
  const files = pictures(join('catalog', folder));
  page += `### ${title}\n\n[The page](https://github.com/vim3d/vim3d/blob/master/docs/${folder}/README.md) · ${files.length} pictures\n\n`;
  page += grid(files.map(file => {
    const name = file.replace(/\.\w+$/, ''), scene = `catalog/${folder}/${name}.vim3d`;
    const link = existsSync(join(here, scene)) ? scene : `catalog/${folder}/${file}`;
    return `<a href="${link}"><img src="catalog/${folder}/${file}" alt="${name}" width="280" /></a><br /><sub><code>${name}</code></sub>`;
  }));
}
page += `## How this repository is kept

- \`catalog/<package>/\` is written by that package's script in the Vim3D repository
  (\`node packages/<package>/scripts/catalog.mjs --render\`, with \`VIM3D_GALLERY\` set to a checkout of this one).
  It writes each picture and its scene. Do not edit them here.
- \`starter/\` holds the pictures of the starter's scenes.
- \`readme/\` holds the pictures and logos of Vim3D's own front page.
- \`scenes/\` is for larger examples: a scene, and its picture beside it under the same name.
- \`node index.mjs\` writes this page again.

BSD-3-Clause, as Vim3D is.
`;
writeFileSync(join(here, 'README.md'), page);
console.log('README.md');
