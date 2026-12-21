# Constructive 3D Gallery

Pictures and example scenes for [Constructive 3D](https://github.com/constructive-io/constructive-3d). Nothing here is a model file: every
picture was rendered from the scene beside it, a text file of a few lines.

They are kept here, and not with the software, so that the software stays small to clone.

## Render one yourself

```sh
npm install -g constructive-3d
constructive-3d render catalog/people/person.c3d --frames 0-0 --out out
```

Rendering needs Chrome or Chromium (`--browser <executable>` if it is not found). `constructive-3d check <scene>`
says what is wrong with a scene.

Scene files declare their asset libraries with `use @constructive-3d/<package>`. Operator names follow
`[ctx:][ns::]name[::ver]`; the gallery uses short names such as `person` and `surfacePattern`.

## Example scenes

Larger scenes, each a text file of about a hundred lines. Click one to read it.

![A street in motion](scenes/street-in-motion.gif)

In `street-in-motion` one line, `expr /geo/street/time "$T"`, sets the street's people walking and its traffic driving.

<table>
  <tr>
    <td align="center" width="33%"><a href="scenes/after-rain.c3d"><img src="scenes/after-rain.jpg" alt="A street after rain" width="280" /></a><br /><sub>A street after rain · <code>after-rain</code></sub></td>
    <td align="center" width="33%"><a href="scenes/beach.c3d"><img src="scenes/beach.jpg" alt="A beach: the sea coming in to a shore" width="280" /></a><br /><sub>A beach: the sea coming in to a shore · <code>beach</code></sub></td>
    <td align="center" width="33%"><a href="scenes/city-at-night.c3d"><img src="scenes/city-at-night.jpg" alt="A town after dark" width="280" /></a><br /><sub>A town after dark · <code>city-at-night</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="scenes/dry-lawn.c3d"><img src="scenes/dry-lawn.jpg" alt="A lawn at the end of a dry summer" width="280" /></a><br /><sub>A lawn at the end of a dry summer · <code>dry-lawn</code></sub></td>
    <td align="center" width="33%"><a href="scenes/harbour-at-night.c3d"><img src="scenes/harbour-at-night.jpg" alt="A harbour after dark, mirrored in its water" width="280" /></a><br /><sub>A harbour after dark, mirrored in its water · <code>harbour-at-night</code></sub></td>
    <td align="center" width="33%"><a href="scenes/harbour-in-fog.c3d"><img src="scenes/harbour-in-fog.jpg" alt="A harbour in fog" width="280" /></a><br /><sub>A harbour in fog · <code>harbour-in-fog</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="scenes/harbour.c3d"><img src="scenes/harbour.jpg" alt="A harbour town" width="280" /></a><br /><sub>A harbour town · <code>harbour</code></sub></td>
    <td align="center" width="33%"><a href="scenes/high-street.c3d"><img src="scenes/high-street.jpg" alt="A high street at dusk" width="280" /></a><br /><sub>A high street at dusk · <code>high-street</code></sub></td>
    <td align="center" width="33%"><a href="scenes/lawn-and-path.c3d"><img src="scenes/lawn-and-path.jpg" alt="A lawn that answers to its path, its trees and a worn corner, in country that runs to far hills" width="280" /></a><br /><sub>A lawn that answers to its path, its trees and a worn corner, in country that runs to far hills · <code>lawn-and-path</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="scenes/lit-windows.c3d"><img src="scenes/lit-windows.jpg" alt="Lit windows after dark" width="280" /></a><br /><sub>Lit windows after dark · <code>lit-windows</code></sub></td>
    <td align="center" width="33%"><a href="scenes/pond-in-rain.c3d"><img src="scenes/pond-in-rain.jpg" alt="A garden pond in the rain" width="280" /></a><br /><sub>A garden pond in the rain · <code>pond-in-rain</code></sub></td>
    <td align="center" width="33%"><a href="scenes/sea-at-dusk.c3d"><img src="scenes/sea-at-dusk.jpg" alt="The open sea at dusk" width="280" /></a><br /><sub>The open sea at dusk · <code>sea-at-dusk</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="scenes/sf-after-dark.c3d"><img src="scenes/sf-after-dark.jpg" alt="A San Francisco street after dark, its rooms and lamps lit" width="280" /></a><br /><sub>A San Francisco street after dark, its rooms and lamps lit · <code>sf-after-dark</code></sub></td>
    <td align="center" width="33%"><a href="scenes/sf-crossing.c3d"><img src="scenes/sf-crossing.jpg" alt="Standing in a San Francisco cross street, looking down the hill past the corner houses" width="280" /></a><br /><sub>Standing in a San Francisco cross street, looking down the hill past the corner houses · <code>sf-crossing</code></sub></td>
    <td align="center" width="33%"><a href="scenes/sf-curved-streets.c3d"><img src="scenes/sf-curved-streets.jpg" alt="A quarter with a curved avenue, a crossing and streets that end on others" width="280" /></a><br /><sub>A quarter with a curved avenue, a crossing and streets that end on others · <code>sf-curved-streets</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="scenes/sf-four-way-at-night.c3d"><img src="scenes/sf-four-way-at-night.jpg" alt="The same junction after dark, its rooms and lamps lit" width="280" /></a><br /><sub>The same junction after dark, its rooms and lamps lit · <code>sf-four-way-at-night</code></sub></td>
    <td align="center" width="33%"><a href="scenes/sf-four-way-at-sunset.c3d"><img src="scenes/sf-four-way-at-sunset.jpg" alt="The same junction as the sun goes down" width="280" /></a><br /><sub>The same junction as the sun goes down · <code>sf-four-way-at-sunset</code></sub></td>
    <td align="center" width="33%"><a href="scenes/sf-four-way.c3d"><img src="scenes/sf-four-way.jpg" alt="A four-way junction in San Francisco: curb ramps, crossings, stop signs and street names" width="280" /></a><br /><sub>A four-way junction in San Francisco: curb ramps, crossings, stop signs and street names · <code>sf-four-way</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="scenes/sf-from-above.c3d"><img src="scenes/sf-from-above.jpg" alt="A San Francisco street from above, its houses built from the city's lots" width="280" /></a><br /><sub>A San Francisco street from above, its houses built from the city's lots · <code>sf-from-above</code></sub></td>
    <td align="center" width="33%"><a href="scenes/sf-hill-street.c3d"><img src="scenes/sf-hill-street.jpg" alt="Down a San Francisco street and up the far hill" width="280" /></a><br /><sub>Down a San Francisco street and up the far hill · <code>sf-hill-street</code></sub></td>
    <td align="center" width="33%"><a href="scenes/sf-lifted-slab.c3d"><img src="scenes/sf-lifted-slab.jpg" alt="A sidewalk slab lifted by the root of a street oak" width="280" /></a><br /><sub>A sidewalk slab lifted by the root of a street oak · <code>sf-lifted-slab</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="scenes/sf-neighbourhood.c3d"><img src="scenes/sf-neighbourhood.jpg" alt="A San Francisco neighbourhood: six streets joined into a grid by cross streets, on one hill" width="280" /></a><br /><sub>A San Francisco neighbourhood: six streets joined into a grid by cross streets, on one hill · <code>sf-neighbourhood</code></sub></td>
    <td align="center" width="33%"><a href="scenes/sf-painted-houses.c3d"><img src="scenes/sf-painted-houses.jpg" alt="Painted houses on a San Francisco hill" width="280" /></a><br /><sub>Painted houses on a San Francisco hill · <code>sf-painted-houses</code></sub></td>
    <td align="center" width="33%"><a href="scenes/sf-parked-block.c3d"><img src="scenes/sf-parked-block.jpg" alt="A block with cars parked in the free curb, each chosen to fit its space" width="280" /></a><br /><sub>A block with cars parked in the free curb, each chosen to fit its space · <code>sf-parked-block</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="scenes/sf-planting-strip.c3d"><img src="scenes/sf-planting-strip.jpg" alt="A planting strip along a San Francisco curb" width="280" /></a><br /><sub>A planting strip along a San Francisco curb · <code>sf-planting-strip</code></sub></td>
    <td align="center" width="33%"><a href="scenes/sf-street-oak.c3d"><img src="scenes/sf-street-oak.jpg" alt="A street oak in its well, a slab lifted by its root" width="280" /></a><br /><sub>A street oak in its well, a slab lifted by its root · <code>sf-street-oak</code></sub></td>
    <td align="center" width="33%"><a href="scenes/sf-town-from-the-air.c3d"><img src="scenes/sf-town-from-the-air.jpg" alt="A grid of streets on a hill, in a town that goes on around it" width="280" /></a><br /><sub>A grid of streets on a hill, in a town that goes on around it · <code>sf-town-from-the-air</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="scenes/sf-uphill.c3d"><img src="scenes/sf-uphill.jpg" alt="Up a San Francisco hill in the early sun" width="280" /></a><br /><sub>Up a San Francisco hill in the early sun · <code>sf-uphill</code></sub></td>
    <td align="center" width="33%"><a href="scenes/square.c3d"><img src="scenes/square.jpg" alt="A garden square" width="280" /></a><br /><sub>A garden square · <code>square</code></sub></td>
    <td align="center" width="33%"><a href="scenes/street-in-motion.c3d"><img src="scenes/street-in-motion.jpg" alt="A street in motion" width="280" /></a><br /><sub>A street in motion · <code>street-in-motion</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="scenes/towers-over-the-sea.c3d"><img src="scenes/towers-over-the-sea.jpg" alt="Towering cumulus over the open sea" width="280" /></a><br /><sub>Towering cumulus over the open sea · <code>towers-over-the-sea</code></sub></td>
    <td align="center" width="33%"><a href="scenes/town-from-outlines.c3d"><img src="scenes/town-from-outlines.jpg" alt="A town from outlines" width="280" /></a><br /><sub>A town from outlines · <code>town-from-outlines</code></sub></td>
    <td align="center" width="33%"><a href="scenes/town-in-fog.c3d"><img src="scenes/town-in-fog.jpg" alt="A town in fog" width="280" /></a><br /><sub>A town in fog · <code>town-in-fog</code></sub></td>
  </tr>
</table>

## The starter

Starter scenes from Constructive 3D, including one that moves:

![People walking](starter/walkers.gif)

The scenes are in [the starter guide](https://github.com/constructive-io/constructive-3d/tree/main/starter).

<table>
  <tr>
    <td align="center" width="33%"><a href="https://github.com/constructive-io/constructive-3d/blob/main/starter/scenes/bridge.c3d"><img src="starter/bridge.jpg" alt="bridge" width="280" /></a><br /><sub><code>bridge</code></sub></td>
    <td align="center" width="33%"><a href="https://github.com/constructive-io/constructive-3d/blob/main/starter/scenes/cable-car.c3d"><img src="starter/cable-car.jpg" alt="cable-car" width="280" /></a><br /><sub><code>cable-car</code></sub></td>
    <td align="center" width="33%"><a href="https://github.com/constructive-io/constructive-3d/blob/main/starter/scenes/cars.c3d"><img src="starter/cars.jpg" alt="cars" width="280" /></a><br /><sub><code>cars</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="https://github.com/constructive-io/constructive-3d/blob/main/starter/own/crates.c3d"><img src="starter/crates.jpg" alt="crates" width="280" /></a><br /><sub><code>crates</code></sub></td>
    <td align="center" width="33%"><a href="https://github.com/constructive-io/constructive-3d/blob/main/starter/scenes/garden.c3d"><img src="starter/garden.jpg" alt="garden" width="280" /></a><br /><sub><code>garden</code></sub></td>
    <td align="center" width="33%"><a href="https://github.com/constructive-io/constructive-3d/blob/main/starter/scenes/houses.c3d"><img src="starter/houses.jpg" alt="houses" width="280" /></a><br /><sub><code>houses</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="https://github.com/constructive-io/constructive-3d/blob/main/starter/scenes/neighbourhood.c3d"><img src="starter/neighbourhood.jpg" alt="neighbourhood" width="280" /></a><br /><sub><code>neighbourhood</code></sub></td>
    <td align="center" width="33%"><a href="https://github.com/constructive-io/constructive-3d/blob/main/starter/scenes/night.c3d"><img src="starter/night.jpg" alt="night" width="280" /></a><br /><sub><code>night</code></sub></td>
    <td align="center" width="33%"><a href="https://github.com/constructive-io/constructive-3d/blob/main/starter/scenes/park.c3d"><img src="starter/park.jpg" alt="park" width="280" /></a><br /><sub><code>park</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="https://github.com/constructive-io/constructive-3d/blob/main/starter/scenes/people.c3d"><img src="starter/people.jpg" alt="people" width="280" /></a><br /><sub><code>people</code></sub></td>
    <td align="center" width="33%"><a href="https://github.com/constructive-io/constructive-3d/blob/main/starter/scenes/street.c3d"><img src="starter/street.jpg" alt="street" width="280" /></a><br /><sub><code>street</code></sub></td>
    <td align="center" width="33%"><a href="https://github.com/constructive-io/constructive-3d/blob/main/starter/scenes/town.c3d"><img src="starter/town.jpg" alt="town" width="280" /></a><br /><sub><code>town</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="https://github.com/constructive-io/constructive-3d/blob/main/starter/scenes/walkers.c3d"><img src="starter/walkers.jpg" alt="walkers" width="280" /></a><br /><sub><code>walkers</code></sub></td>
    <td align="center" width="33%"><a href="https://github.com/constructive-io/constructive-3d/blob/main/starter/scenes/waterfront.c3d"><img src="starter/waterfront.jpg" alt="waterfront" width="280" /></a><br /><sub><code>waterfront</code></sub></td>
  </tr>
</table>

## The catalogue

Every kind of every asset. Each package's page says what each setting does.

### Streets

[The page](https://github.com/constructive-io/constructive-3d/blob/main/docs/streets/README.md) · 46 pictures

<table>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/barrier.c3d"><img src="catalog/streets/barrier.jpg" alt="barrier" width="280" /></a><br /><sub><code>barrier</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/bench.c3d"><img src="catalog/streets/bench.jpg" alt="bench" width="280" /></a><br /><sub><code>bench</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/bike-rack.c3d"><img src="catalog/streets/bike-rack.jpg" alt="bike-rack" width="280" /></a><br /><sub><code>bike-rack</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/bin.c3d"><img src="catalog/streets/bin.jpg" alt="bin" width="280" /></a><br /><sub><code>bin</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/bollard.c3d"><img src="catalog/streets/bollard.jpg" alt="bollard" width="280" /></a><br /><sub><code>bollard</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/cone.c3d"><img src="catalog/streets/cone.jpg" alt="cone" width="280" /></a><br /><sub><code>cone</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/cover.c3d"><img src="catalog/streets/cover.jpg" alt="cover" width="280" /></a><br /><sub><code>cover</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/curb-paint.c3d"><img src="catalog/streets/curb-paint.jpg" alt="curb-paint" width="280" /></a><br /><sub><code>curb-paint</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/curb.c3d"><img src="catalog/streets/curb.jpg" alt="curb" width="280" /></a><br /><sub><code>curb</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/grid-street.c3d"><img src="catalog/streets/grid-street.jpg" alt="grid-street" width="280" /></a><br /><sub><code>grid-street</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/grid.c3d"><img src="catalog/streets/grid.jpg" alt="grid" width="280" /></a><br /><sub><code>grid</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/hydrant.c3d"><img src="catalog/streets/hydrant.jpg" alt="hydrant" width="280" /></a><br /><sub><code>hydrant</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/junction-kinds.c3d"><img src="catalog/streets/junction-kinds.jpg" alt="junction-kinds" width="280" /></a><br /><sub><code>junction-kinds</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/junction-rails.c3d"><img src="catalog/streets/junction-rails.jpg" alt="junction-rails" width="280" /></a><br /><sub><code>junction-rails</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/junction.c3d"><img src="catalog/streets/junction.jpg" alt="junction" width="280" /></a><br /><sub><code>junction</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/lamp.c3d"><img src="catalog/streets/lamp.jpg" alt="lamp" width="280" /></a><br /><sub><code>lamp</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/line.c3d"><img src="catalog/streets/line.jpg" alt="line" width="280" /></a><br /><sub><code>line</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/mailbox.c3d"><img src="catalog/streets/mailbox.jpg" alt="mailbox" width="280" /></a><br /><sub><code>mailbox</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/marking-2.c3d"><img src="catalog/streets/marking-2.jpg" alt="marking-2" width="280" /></a><br /><sub><code>marking-2</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/marking.c3d"><img src="catalog/streets/marking.jpg" alt="marking" width="280" /></a><br /><sub><code>marking</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/meter.c3d"><img src="catalog/streets/meter.jpg" alt="meter" width="280" /></a><br /><sub><code>meter</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/newsbox.c3d"><img src="catalog/streets/newsbox.jpg" alt="newsbox" width="280" /></a><br /><sub><code>newsbox</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/patch.c3d"><img src="catalog/streets/patch.jpg" alt="patch" width="280" /></a><br /><sub><code>patch</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/planter.c3d"><img src="catalog/streets/planter.jpg" alt="planter" width="280" /></a><br /><sub><code>planter</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/pole.c3d"><img src="catalog/streets/pole.jpg" alt="pole" width="280" /></a><br /><sub><code>pole</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/road-2.c3d"><img src="catalog/streets/road-2.jpg" alt="road-2" width="280" /></a><br /><sub><code>road-2</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/road-3.c3d"><img src="catalog/streets/road-3.jpg" alt="road-3" width="280" /></a><br /><sub><code>road-3</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/road.c3d"><img src="catalog/streets/road.jpg" alt="road" width="280" /></a><br /><sub><code>road</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/shelter.c3d"><img src="catalog/streets/shelter.jpg" alt="shelter" width="280" /></a><br /><sub><code>shelter</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/sidewalk-paving-2.c3d"><img src="catalog/streets/sidewalk-paving-2.jpg" alt="sidewalk-paving-2" width="280" /></a><br /><sub><code>sidewalk-paving-2</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/sidewalk-paving.c3d"><img src="catalog/streets/sidewalk-paving.jpg" alt="sidewalk-paving" width="280" /></a><br /><sub><code>sidewalk-paving</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/sidewalk.c3d"><img src="catalog/streets/sidewalk.jpg" alt="sidewalk" width="280" /></a><br /><sub><code>sidewalk</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/sign-2.c3d"><img src="catalog/streets/sign-2.jpg" alt="sign-2" width="280" /></a><br /><sub><code>sign-2</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/sign.c3d"><img src="catalog/streets/sign.jpg" alt="sign" width="280" /></a><br /><sub><code>sign</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/signal.c3d"><img src="catalog/streets/signal.jpg" alt="signal" width="280" /></a><br /><sub><code>signal</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/street-alley.c3d"><img src="catalog/streets/street-alley.jpg" alt="street-alley" width="280" /></a><br /><sub><code>street-alley</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/street-avenue.c3d"><img src="catalog/streets/street-avenue.jpg" alt="street-avenue" width="280" /></a><br /><sub><code>street-avenue</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/street-bikeway.c3d"><img src="catalog/streets/street-bikeway.jpg" alt="street-bikeway" width="280" /></a><br /><sub><code>street-bikeway</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/street-cable.c3d"><img src="catalog/streets/street-cable.jpg" alt="street-cable" width="280" /></a><br /><sub><code>street-cable</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/street-main-at-night.c3d"><img src="catalog/streets/street-main-at-night.jpg" alt="street-main-at-night" width="280" /></a><br /><sub><code>street-main-at-night</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/street-main.c3d"><img src="catalog/streets/street-main.jpg" alt="street-main" width="280" /></a><br /><sub><code>street-main</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/street-path.c3d"><img src="catalog/streets/street-path.jpg" alt="street-path" width="280" /></a><br /><sub><code>street-path</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/street-residential.c3d"><img src="catalog/streets/street-residential.jpg" alt="street-residential" width="280" /></a><br /><sub><code>street-residential</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/street-streetcar.c3d"><img src="catalog/streets/street-streetcar.jpg" alt="street-streetcar" width="280" /></a><br /><sub><code>street-streetcar</code></sub></td>
    <td align="center" width="33%"><a href="catalog/streets/street-transit.c3d"><img src="catalog/streets/street-transit.jpg" alt="street-transit" width="280" /></a><br /><sub><code>street-transit</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/streets/tree-grate.c3d"><img src="catalog/streets/tree-grate.jpg" alt="tree-grate" width="280" /></a><br /><sub><code>tree-grate</code></sub></td>
  </tr>
</table>

### Vehicles

[The page](https://github.com/constructive-io/constructive-3d/blob/main/docs/vehicles/README.md) · 12 pictures

<table>
  <tr>
    <td align="center" width="33%"><a href="catalog/vehicles/car-2.c3d"><img src="catalog/vehicles/car-2.jpg" alt="car-2" width="280" /></a><br /><sub><code>car-2</code></sub></td>
    <td align="center" width="33%"><a href="catalog/vehicles/car-3.c3d"><img src="catalog/vehicles/car-3.jpg" alt="car-3" width="280" /></a><br /><sub><code>car-3</code></sub></td>
    <td align="center" width="33%"><a href="catalog/vehicles/car-4.c3d"><img src="catalog/vehicles/car-4.jpg" alt="car-4" width="280" /></a><br /><sub><code>car-4</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/vehicles/car-5.c3d"><img src="catalog/vehicles/car-5.jpg" alt="car-5" width="280" /></a><br /><sub><code>car-5</code></sub></td>
    <td align="center" width="33%"><a href="catalog/vehicles/car-livery.c3d"><img src="catalog/vehicles/car-livery.jpg" alt="car-livery" width="280" /></a><br /><sub><code>car-livery</code></sub></td>
    <td align="center" width="33%"><a href="catalog/vehicles/car-people.c3d"><img src="catalog/vehicles/car-people.jpg" alt="car-people" width="280" /></a><br /><sub><code>car-people</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/vehicles/car-tinted.c3d"><img src="catalog/vehicles/car-tinted.jpg" alt="car-tinted" width="280" /></a><br /><sub><code>car-tinted</code></sub></td>
    <td align="center" width="33%"><a href="catalog/vehicles/car.c3d"><img src="catalog/vehicles/car.jpg" alt="car" width="280" /></a><br /><sub><code>car</code></sub></td>
    <td align="center" width="33%"><a href="catalog/vehicles/motorcycle.c3d"><img src="catalog/vehicles/motorcycle.jpg" alt="motorcycle" width="280" /></a><br /><sub><code>motorcycle</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/vehicles/tram-2.c3d"><img src="catalog/vehicles/tram-2.jpg" alt="tram-2" width="280" /></a><br /><sub><code>tram-2</code></sub></td>
    <td align="center" width="33%"><a href="catalog/vehicles/tram-3.c3d"><img src="catalog/vehicles/tram-3.jpg" alt="tram-3" width="280" /></a><br /><sub><code>tram-3</code></sub></td>
    <td align="center" width="33%"><a href="catalog/vehicles/tram.c3d"><img src="catalog/vehicles/tram.jpg" alt="tram" width="280" /></a><br /><sub><code>tram</code></sub></td>
  </tr>
</table>

### People

[The page](https://github.com/constructive-io/constructive-3d/blob/main/docs/people/README.md) · 11 pictures

<table>
  <tr>
    <td align="center" width="33%"><a href="catalog/people/person-2.c3d"><img src="catalog/people/person-2.jpg" alt="person-2" width="280" /></a><br /><sub><code>person-2</code></sub></td>
    <td align="center" width="33%"><a href="catalog/people/person-bag.c3d"><img src="catalog/people/person-bag.jpg" alt="person-bag" width="280" /></a><br /><sub><code>person-bag</code></sub></td>
    <td align="center" width="33%"><a href="catalog/people/person-carries.c3d"><img src="catalog/people/person-carries.jpg" alt="person-carries" width="280" /></a><br /><sub><code>person-carries</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/people/person-glasses.c3d"><img src="catalog/people/person-glasses.jpg" alt="person-glasses" width="280" /></a><br /><sub><code>person-glasses</code></sub></td>
    <td align="center" width="33%"><a href="catalog/people/person-hair.c3d"><img src="catalog/people/person-hair.jpg" alt="person-hair" width="280" /></a><br /><sub><code>person-hair</code></sub></td>
    <td align="center" width="33%"><a href="catalog/people/person-hat.c3d"><img src="catalog/people/person-hat.jpg" alt="person-hat" width="280" /></a><br /><sub><code>person-hat</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/people/person-outerwear.c3d"><img src="catalog/people/person-outerwear.jpg" alt="person-outerwear" width="280" /></a><br /><sub><code>person-outerwear</code></sub></td>
    <td align="center" width="33%"><a href="catalog/people/person-pose-2.c3d"><img src="catalog/people/person-pose-2.jpg" alt="person-pose-2" width="280" /></a><br /><sub><code>person-pose-2</code></sub></td>
    <td align="center" width="33%"><a href="catalog/people/person-pose.c3d"><img src="catalog/people/person-pose.jpg" alt="person-pose" width="280" /></a><br /><sub><code>person-pose</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/people/person-walking.c3d"><img src="catalog/people/person-walking.jpg" alt="person-walking" width="280" /></a><br /><sub><code>person-walking</code></sub></td>
    <td align="center" width="33%"><a href="catalog/people/person.c3d"><img src="catalog/people/person.jpg" alt="person" width="280" /></a><br /><sub><code>person</code></sub></td>
  </tr>
</table>

### Bridges and viaducts

[The page](https://github.com/constructive-io/constructive-3d/blob/main/docs/structures/README.md) · 8 pictures

<table>
  <tr>
    <td align="center" width="33%"><a href="catalog/structures/bridge-deck.c3d"><img src="catalog/structures/bridge-deck.jpg" alt="bridge-deck" width="280" /></a><br /><sub><code>bridge-deck</code></sub></td>
    <td align="center" width="33%"><a href="catalog/structures/bridge-footbridge.c3d"><img src="catalog/structures/bridge-footbridge.jpg" alt="bridge-footbridge" width="280" /></a><br /><sub><code>bridge-footbridge</code></sub></td>
    <td align="center" width="33%"><a href="catalog/structures/bridge-grand.c3d"><img src="catalog/structures/bridge-grand.jpg" alt="bridge-grand" width="280" /></a><br /><sub><code>bridge-grand</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/structures/bridge-suspension.c3d"><img src="catalog/structures/bridge-suspension.jpg" alt="bridge-suspension" width="280" /></a><br /><sub><code>bridge-suspension</code></sub></td>
    <td align="center" width="33%"><a href="catalog/structures/viaduct-arches.c3d"><img src="catalog/structures/viaduct-arches.jpg" alt="viaduct-arches" width="280" /></a><br /><sub><code>viaduct-arches</code></sub></td>
    <td align="center" width="33%"><a href="catalog/structures/viaduct-rail.c3d"><img src="catalog/structures/viaduct-rail.jpg" alt="viaduct-rail" width="280" /></a><br /><sub><code>viaduct-rail</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/structures/viaduct-road.c3d"><img src="catalog/structures/viaduct-road.jpg" alt="viaduct-road" width="280" /></a><br /><sub><code>viaduct-road</code></sub></td>
    <td align="center" width="33%"><a href="catalog/structures/viaduct-top.c3d"><img src="catalog/structures/viaduct-top.jpg" alt="viaduct-top" width="280" /></a><br /><sub><code>viaduct-top</code></sub></td>
  </tr>
</table>

### Parks, playgrounds and squares

[The page](https://github.com/constructive-io/constructive-3d/blob/main/docs/parks/README.md) · 12 pictures

<table>
  <tr>
    <td align="center" width="33%"><a href="catalog/parks/climber.c3d"><img src="catalog/parks/climber.jpg" alt="climber" width="280" /></a><br /><sub><code>climber</code></sub></td>
    <td align="center" width="33%"><a href="catalog/parks/fountain.c3d"><img src="catalog/parks/fountain.jpg" alt="fountain" width="280" /></a><br /><sub><code>fountain</code></sub></td>
    <td align="center" width="33%"><a href="catalog/parks/monument.c3d"><img src="catalog/parks/monument.jpg" alt="monument" width="280" /></a><br /><sub><code>monument</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/parks/playground-adventure.c3d"><img src="catalog/parks/playground-adventure.jpg" alt="playground-adventure" width="280" /></a><br /><sub><code>playground-adventure</code></sub></td>
    <td align="center" width="33%"><a href="catalog/parks/playground-neighbourhood.c3d"><img src="catalog/parks/playground-neighbourhood.jpg" alt="playground-neighbourhood" width="280" /></a><br /><sub><code>playground-neighbourhood</code></sub></td>
    <td align="center" width="33%"><a href="catalog/parks/playground-pocket.c3d"><img src="catalog/parks/playground-pocket.jpg" alt="playground-pocket" width="280" /></a><br /><sub><code>playground-pocket</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/parks/plaza-court.c3d"><img src="catalog/parks/plaza-court.jpg" alt="plaza-court" width="280" /></a><br /><sub><code>plaza-court</code></sub></td>
    <td align="center" width="33%"><a href="catalog/parks/plaza-square.c3d"><img src="catalog/parks/plaza-square.jpg" alt="plaza-square" width="280" /></a><br /><sub><code>plaza-square</code></sub></td>
    <td align="center" width="33%"><a href="catalog/parks/plaza-terrace.c3d"><img src="catalog/parks/plaza-terrace.jpg" alt="plaza-terrace" width="280" /></a><br /><sub><code>plaza-terrace</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/parks/slide.c3d"><img src="catalog/parks/slide.jpg" alt="slide" width="280" /></a><br /><sub><code>slide</code></sub></td>
    <td align="center" width="33%"><a href="catalog/parks/steps.c3d"><img src="catalog/parks/steps.jpg" alt="steps" width="280" /></a><br /><sub><code>steps</code></sub></td>
    <td align="center" width="33%"><a href="catalog/parks/swings.c3d"><img src="catalog/parks/swings.jpg" alt="swings" width="280" /></a><br /><sub><code>swings</code></sub></td>
  </tr>
</table>

### Buildings

[The page](https://github.com/constructive-io/constructive-3d/blob/main/docs/buildings/README.md) · 59 pictures

<table>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/blocks.jpg"><img src="catalog/buildings/blocks.jpg" alt="blocks" width="280" /></a><br /><sub><code>blocks</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/detail.c3d"><img src="catalog/buildings/detail.jpg" alt="detail" width="280" /></a><br /><sub><code>detail</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/kind-contemporary.c3d"><img src="catalog/buildings/kind-contemporary.jpg" alt="kind-contemporary" width="280" /></a><br /><sub><code>kind-contemporary</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/kind-edwardian.c3d"><img src="catalog/buildings/kind-edwardian.jpg" alt="kind-edwardian" width="280" /></a><br /><sub><code>kind-edwardian</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/kind-georgian.c3d"><img src="catalog/buildings/kind-georgian.jpg" alt="kind-georgian" width="280" /></a><br /><sub><code>kind-georgian</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/kind-italianate.c3d"><img src="catalog/buildings/kind-italianate.jpg" alt="kind-italianate" width="280" /></a><br /><sub><code>kind-italianate</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/kind-modern.c3d"><img src="catalog/buildings/kind-modern.jpg" alt="kind-modern" width="280" /></a><br /><sub><code>kind-modern</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/kind-queenanne.c3d"><img src="catalog/buildings/kind-queenanne.jpg" alt="kind-queenanne" width="280" /></a><br /><sub><code>kind-queenanne</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/kind-tower.c3d"><img src="catalog/buildings/kind-tower.jpg" alt="kind-tower" width="280" /></a><br /><sub><code>kind-tower</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/kind-victorian.c3d"><img src="catalog/buildings/kind-victorian.jpg" alt="kind-victorian" width="280" /></a><br /><sub><code>kind-victorian</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/kind-warehouse.c3d"><img src="catalog/buildings/kind-warehouse.jpg" alt="kind-warehouse" width="280" /></a><br /><sub><code>kind-warehouse</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/lit.jpg"><img src="catalog/buildings/lit.jpg" alt="lit" width="280" /></a><br /><sub><code>lit</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/paints-contemporary.c3d"><img src="catalog/buildings/paints-contemporary.jpg" alt="paints-contemporary" width="280" /></a><br /><sub><code>paints-contemporary</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/paints-contemporary.c3d"><img src="catalog/buildings/paints-contemporary.svg" alt="paints-contemporary" width="280" /></a><br /><sub><code>paints-contemporary</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/paints-edwardian.c3d"><img src="catalog/buildings/paints-edwardian.jpg" alt="paints-edwardian" width="280" /></a><br /><sub><code>paints-edwardian</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/paints-edwardian.c3d"><img src="catalog/buildings/paints-edwardian.svg" alt="paints-edwardian" width="280" /></a><br /><sub><code>paints-edwardian</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/paints-georgian.c3d"><img src="catalog/buildings/paints-georgian.jpg" alt="paints-georgian" width="280" /></a><br /><sub><code>paints-georgian</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/paints-georgian.c3d"><img src="catalog/buildings/paints-georgian.svg" alt="paints-georgian" width="280" /></a><br /><sub><code>paints-georgian</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/paints-modern.c3d"><img src="catalog/buildings/paints-modern.jpg" alt="paints-modern" width="280" /></a><br /><sub><code>paints-modern</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/paints-modern.c3d"><img src="catalog/buildings/paints-modern.svg" alt="paints-modern" width="280" /></a><br /><sub><code>paints-modern</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/paints-painted-1.c3d"><img src="catalog/buildings/paints-painted-1.jpg" alt="paints-painted-1" width="280" /></a><br /><sub><code>paints-painted-1</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/paints-painted-2.c3d"><img src="catalog/buildings/paints-painted-2.jpg" alt="paints-painted-2" width="280" /></a><br /><sub><code>paints-painted-2</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/paints-painted.svg"><img src="catalog/buildings/paints-painted.svg" alt="paints-painted" width="280" /></a><br /><sub><code>paints-painted</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/paints-tower.c3d"><img src="catalog/buildings/paints-tower.jpg" alt="paints-tower" width="280" /></a><br /><sub><code>paints-tower</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/paints-tower.c3d"><img src="catalog/buildings/paints-tower.svg" alt="paints-tower" width="280" /></a><br /><sub><code>paints-tower</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/paints-warehouse.c3d"><img src="catalog/buildings/paints-warehouse.jpg" alt="paints-warehouse" width="280" /></a><br /><sub><code>paints-warehouse</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/paints-warehouse.c3d"><img src="catalog/buildings/paints-warehouse.svg" alt="paints-warehouse" width="280" /></a><br /><sub><code>paints-warehouse</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/part-balustrade.c3d"><img src="catalog/buildings/part-balustrade.jpg" alt="part-balustrade" width="280" /></a><br /><sub><code>part-balustrade</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/part-bracket.c3d"><img src="catalog/buildings/part-bracket.jpg" alt="part-bracket" width="280" /></a><br /><sub><code>part-bracket</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/part-chimney.c3d"><img src="catalog/buildings/part-chimney.jpg" alt="part-chimney" width="280" /></a><br /><sub><code>part-chimney</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/part-column.c3d"><img src="catalog/buildings/part-column.jpg" alt="part-column" width="280" /></a><br /><sub><code>part-column</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/part-cornice.c3d"><img src="catalog/buildings/part-cornice.jpg" alt="part-cornice" width="280" /></a><br /><sub><code>part-cornice</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/part-deck-1.c3d"><img src="catalog/buildings/part-deck-1.jpg" alt="part-deck-1" width="280" /></a><br /><sub><code>part-deck-1</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/part-deck-2.c3d"><img src="catalog/buildings/part-deck-2.jpg" alt="part-deck-2" width="280" /></a><br /><sub><code>part-deck-2</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/part-door.c3d"><img src="catalog/buildings/part-door.jpg" alt="part-door" width="280" /></a><br /><sub><code>part-door</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/part-fence-1.c3d"><img src="catalog/buildings/part-fence-1.jpg" alt="part-fence-1" width="280" /></a><br /><sub><code>part-fence-1</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/part-fence-2.c3d"><img src="catalog/buildings/part-fence-2.jpg" alt="part-fence-2" width="280" /></a><br /><sub><code>part-fence-2</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/part-frieze.c3d"><img src="catalog/buildings/part-frieze.jpg" alt="part-frieze" width="280" /></a><br /><sub><code>part-frieze</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/part-panel.c3d"><img src="catalog/buildings/part-panel.jpg" alt="part-panel" width="280" /></a><br /><sub><code>part-panel</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/part-pediment.c3d"><img src="catalog/buildings/part-pediment.jpg" alt="part-pediment" width="280" /></a><br /><sub><code>part-pediment</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/part-portico.c3d"><img src="catalog/buildings/part-portico.jpg" alt="part-portico" width="280" /></a><br /><sub><code>part-portico</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/part-roof.c3d"><img src="catalog/buildings/part-roof.jpg" alt="part-roof" width="280" /></a><br /><sub><code>part-roof</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/part-shingles.c3d"><img src="catalog/buildings/part-shingles.jpg" alt="part-shingles" width="280" /></a><br /><sub><code>part-shingles</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/part-siding.c3d"><img src="catalog/buildings/part-siding.jpg" alt="part-siding" width="280" /></a><br /><sub><code>part-siding</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/part-stairs.c3d"><img src="catalog/buildings/part-stairs.jpg" alt="part-stairs" width="280" /></a><br /><sub><code>part-stairs</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/part-storefront.c3d"><img src="catalog/buildings/part-storefront.jpg" alt="part-storefront" width="280" /></a><br /><sub><code>part-storefront</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/part-turret.c3d"><img src="catalog/buildings/part-turret.jpg" alt="part-turret" width="280" /></a><br /><sub><code>part-turret</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/part-wallPanel.c3d"><img src="catalog/buildings/part-wallPanel.jpg" alt="part-wallPanel" width="280" /></a><br /><sub><code>part-wallPanel</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/part-window.c3d"><img src="catalog/buildings/part-window.jpg" alt="part-window" width="280" /></a><br /><sub><code>part-window</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/row-edwardian.c3d"><img src="catalog/buildings/row-edwardian.jpg" alt="row-edwardian" width="280" /></a><br /><sub><code>row-edwardian</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/row-georgian.c3d"><img src="catalog/buildings/row-georgian.jpg" alt="row-georgian" width="280" /></a><br /><sub><code>row-georgian</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/row-lots.c3d"><img src="catalog/buildings/row-lots.jpg" alt="row-lots" width="280" /></a><br /><sub><code>row-lots</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/row-modern.c3d"><img src="catalog/buildings/row-modern.jpg" alt="row-modern" width="280" /></a><br /><sub><code>row-modern</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/row-shops.c3d"><img src="catalog/buildings/row-shops.jpg" alt="row-shops" width="280" /></a><br /><sub><code>row-shops</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/row-warehouse.c3d"><img src="catalog/buildings/row-warehouse.jpg" alt="row-warehouse" width="280" /></a><br /><sub><code>row-warehouse</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/row.c3d"><img src="catalog/buildings/row.jpg" alt="row" width="280" /></a><br /><sub><code>row</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/windows-day.jpg"><img src="catalog/buildings/windows-day.jpg" alt="windows-day" width="280" /></a><br /><sub><code>windows-day</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/buildings/windows-far.jpg"><img src="catalog/buildings/windows-far.jpg" alt="windows-far" width="280" /></a><br /><sub><code>windows-far</code></sub></td>
    <td align="center" width="33%"><a href="catalog/buildings/windows-night.jpg"><img src="catalog/buildings/windows-night.jpg" alt="windows-night" width="280" /></a><br /><sub><code>windows-night</code></sub></td>
  </tr>
</table>

### Cities

[The page](https://github.com/constructive-io/constructive-3d/blob/main/docs/cities/README.md) · 11 pictures

<table>
  <tr>
    <td align="center" width="33%"><a href="catalog/cities/city-bend.c3d"><img src="catalog/cities/city-bend.jpg" alt="city-bend" width="280" /></a><br /><sub><code>city-bend</code></sub></td>
    <td align="center" width="33%"><a href="catalog/cities/city-climb.c3d"><img src="catalog/cities/city-climb.jpg" alt="city-climb" width="280" /></a><br /><sub><code>city-climb</code></sub></td>
    <td align="center" width="33%"><a href="catalog/cities/city-crescent.c3d"><img src="catalog/cities/city-crescent.jpg" alt="city-crescent" width="280" /></a><br /><sub><code>city-crescent</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/cities/city-grid.c3d"><img src="catalog/cities/city-grid.jpg" alt="city-grid" width="280" /></a><br /><sub><code>city-grid</code></sub></td>
    <td align="center" width="33%"><a href="catalog/cities/city-junction.c3d"><img src="catalog/cities/city-junction.jpg" alt="city-junction" width="280" /></a><br /><sub><code>city-junction</code></sub></td>
    <td align="center" width="33%"><a href="catalog/cities/city-modern.c3d"><img src="catalog/cities/city-modern.jpg" alt="city-modern" width="280" /></a><br /><sub><code>city-modern</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/cities/city-quarter.c3d"><img src="catalog/cities/city-quarter.jpg" alt="city-quarter" width="280" /></a><br /><sub><code>city-quarter</code></sub></td>
    <td align="center" width="33%"><a href="catalog/cities/city-shops.c3d"><img src="catalog/cities/city-shops.jpg" alt="city-shops" width="280" /></a><br /><sub><code>city-shops</code></sub></td>
    <td align="center" width="33%"><a href="catalog/cities/city-stamped.c3d"><img src="catalog/cities/city-stamped.jpg" alt="city-stamped" width="280" /></a><br /><sub><code>city-stamped</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/cities/city-street.c3d"><img src="catalog/cities/city-street.jpg" alt="city-street" width="280" /></a><br /><sub><code>city-street</code></sub></td>
    <td align="center" width="33%"><a href="catalog/cities/city-switchback.c3d"><img src="catalog/cities/city-switchback.jpg" alt="city-switchback" width="280" /></a><br /><sub><code>city-switchback</code></sub></td>
  </tr>
</table>

### Plants

[The page](https://github.com/constructive-io/constructive-3d/blob/main/docs/plants/README.md) · 30 pictures

<table>
  <tr>
    <td align="center" width="33%"><a href="catalog/plants/part-flower.c3d"><img src="catalog/plants/part-flower.jpg" alt="part-flower" width="280" /></a><br /><sub><code>part-flower</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/part-fruit.c3d"><img src="catalog/plants/part-fruit.jpg" alt="part-fruit" width="280" /></a><br /><sub><code>part-fruit</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/part-leaf-1.c3d"><img src="catalog/plants/part-leaf-1.jpg" alt="part-leaf-1" width="280" /></a><br /><sub><code>part-leaf-1</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/plants/part-leaf-2.c3d"><img src="catalog/plants/part-leaf-2.jpg" alt="part-leaf-2" width="280" /></a><br /><sub><code>part-leaf-2</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/plant-agave.c3d"><img src="catalog/plants/plant-agave.jpg" alt="plant-agave" width="280" /></a><br /><sub><code>plant-agave</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/plant-bamboo.c3d"><img src="catalog/plants/plant-bamboo.jpg" alt="plant-bamboo" width="280" /></a><br /><sub><code>plant-bamboo</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/plants/plant-blossom.c3d"><img src="catalog/plants/plant-blossom.jpg" alt="plant-blossom" width="280" /></a><br /><sub><code>plant-blossom</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/plant-boxwood.c3d"><img src="catalog/plants/plant-boxwood.jpg" alt="plant-boxwood" width="280" /></a><br /><sub><code>plant-boxwood</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/plant-citrus.c3d"><img src="catalog/plants/plant-citrus.jpg" alt="plant-citrus" width="280" /></a><br /><sub><code>plant-citrus</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/plants/plant-conifer.c3d"><img src="catalog/plants/plant-conifer.jpg" alt="plant-conifer" width="280" /></a><br /><sub><code>plant-conifer</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/plant-fern.c3d"><img src="catalog/plants/plant-fern.jpg" alt="plant-fern" width="280" /></a><br /><sub><code>plant-fern</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/plant-flower.c3d"><img src="catalog/plants/plant-flower.jpg" alt="plant-flower" width="280" /></a><br /><sub><code>plant-flower</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/plants/plant-fountain.c3d"><img src="catalog/plants/plant-fountain.jpg" alt="plant-fountain" width="280" /></a><br /><sub><code>plant-fountain</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/plant-grass.c3d"><img src="catalog/plants/plant-grass.jpg" alt="plant-grass" width="280" /></a><br /><sub><code>plant-grass</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/plant-hydrangea.c3d"><img src="catalog/plants/plant-hydrangea.jpg" alt="plant-hydrangea" width="280" /></a><br /><sub><code>plant-hydrangea</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/plants/plant-lavender.c3d"><img src="catalog/plants/plant-lavender.jpg" alt="plant-lavender" width="280" /></a><br /><sub><code>plant-lavender</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/plant-oak.c3d"><img src="catalog/plants/plant-oak.jpg" alt="plant-oak" width="280" /></a><br /><sub><code>plant-oak</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/plant-palm.c3d"><img src="catalog/plants/plant-palm.jpg" alt="plant-palm" width="280" /></a><br /><sub><code>plant-palm</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/plants/plant-rose.c3d"><img src="catalog/plants/plant-rose.jpg" alt="plant-rose" width="280" /></a><br /><sub><code>plant-rose</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/plant-shrub.c3d"><img src="catalog/plants/plant-shrub.jpg" alt="plant-shrub" width="280" /></a><br /><sub><code>plant-shrub</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/plant-tree.c3d"><img src="catalog/plants/plant-tree.jpg" alt="plant-tree" width="280" /></a><br /><sub><code>plant-tree</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/plants/plant-tropical.c3d"><img src="catalog/plants/plant-tropical.jpg" alt="plant-tropical" width="280" /></a><br /><sub><code>plant-tropical</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/plant-willow.c3d"><img src="catalog/plants/plant-willow.jpg" alt="plant-willow" width="280" /></a><br /><sub><code>plant-willow</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/planting-bed.c3d"><img src="catalog/plants/planting-bed.jpg" alt="planting-bed" width="280" /></a><br /><sub><code>planting-bed</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/plants/planting-garden.c3d"><img src="catalog/plants/planting-garden.jpg" alt="planting-garden" width="280" /></a><br /><sub><code>planting-garden</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/planting-hedge.c3d"><img src="catalog/plants/planting-hedge.jpg" alt="planting-hedge" width="280" /></a><br /><sub><code>planting-hedge</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/planting-lawn.c3d"><img src="catalog/plants/planting-lawn.jpg" alt="planting-lawn" width="280" /></a><br /><sub><code>planting-lawn</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/plants/planting-plantBed.c3d"><img src="catalog/plants/planting-plantBed.jpg" alt="planting-plantBed" width="280" /></a><br /><sub><code>planting-plantBed</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/planting-stand.c3d"><img src="catalog/plants/planting-stand.jpg" alt="planting-stand" width="280" /></a><br /><sub><code>planting-stand</code></sub></td>
    <td align="center" width="33%"><a href="catalog/plants/planting-sward.c3d"><img src="catalog/plants/planting-sward.jpg" alt="planting-sward" width="280" /></a><br /><sub><code>planting-sward</code></sub></td>
  </tr>
</table>

### Skies, clouds, water and surfaces

[The page](https://github.com/constructive-io/constructive-3d/blob/main/docs/patterns/README.md) · 46 pictures

<table>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/clouds-altocumulus.c3d"><img src="catalog/patterns/clouds-altocumulus.jpg" alt="clouds-altocumulus" width="280" /></a><br /><sub><code>clouds-altocumulus</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/clouds-at-dawn.c3d"><img src="catalog/patterns/clouds-at-dawn.jpg" alt="clouds-at-dawn" width="280" /></a><br /><sub><code>clouds-at-dawn</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/clouds-at-dusk.c3d"><img src="catalog/patterns/clouds-at-dusk.jpg" alt="clouds-at-dusk" width="280" /></a><br /><sub><code>clouds-at-dusk</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/clouds-at-night.c3d"><img src="catalog/patterns/clouds-at-night.jpg" alt="clouds-at-night" width="280" /></a><br /><sub><code>clouds-at-night</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/clouds-at-noon.c3d"><img src="catalog/patterns/clouds-at-noon.jpg" alt="clouds-at-noon" width="280" /></a><br /><sub><code>clouds-at-noon</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/clouds-cirrus.c3d"><img src="catalog/patterns/clouds-cirrus.jpg" alt="clouds-cirrus" width="280" /></a><br /><sub><code>clouds-cirrus</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/clouds-cumulus.c3d"><img src="catalog/patterns/clouds-cumulus.jpg" alt="clouds-cumulus" width="280" /></a><br /><sub><code>clouds-cumulus</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/clouds-nimbus.c3d"><img src="catalog/patterns/clouds-nimbus.jpg" alt="clouds-nimbus" width="280" /></a><br /><sub><code>clouds-nimbus</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/clouds-overcast.c3d"><img src="catalog/patterns/clouds-overcast.jpg" alt="clouds-overcast" width="280" /></a><br /><sub><code>clouds-overcast</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/clouds-puffs.c3d"><img src="catalog/patterns/clouds-puffs.jpg" alt="clouds-puffs" width="280" /></a><br /><sub><code>clouds-puffs</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/clouds-stratocumulus.c3d"><img src="catalog/patterns/clouds-stratocumulus.jpg" alt="clouds-stratocumulus" width="280" /></a><br /><sub><code>clouds-stratocumulus</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/clouds-stratus.c3d"><img src="catalog/patterns/clouds-stratus.jpg" alt="clouds-stratus" width="280" /></a><br /><sub><code>clouds-stratus</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/clouds-towering.c3d"><img src="catalog/patterns/clouds-towering.jpg" alt="clouds-towering" width="280" /></a><br /><sub><code>clouds-towering</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/ground.c3d"><img src="catalog/patterns/ground.jpg" alt="ground" width="280" /></a><br /><sub><code>ground</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/pattern-changed.c3d"><img src="catalog/patterns/pattern-changed.jpg" alt="pattern-changed" width="280" /></a><br /><sub><code>pattern-changed</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/patterns-1.c3d"><img src="catalog/patterns/patterns-1.jpg" alt="patterns-1" width="280" /></a><br /><sub><code>patterns-1</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/patterns-2.c3d"><img src="catalog/patterns/patterns-2.jpg" alt="patterns-2" width="280" /></a><br /><sub><code>patterns-2</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/patterns-3.c3d"><img src="catalog/patterns/patterns-3.jpg" alt="patterns-3" width="280" /></a><br /><sub><code>patterns-3</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/patterns-4.c3d"><img src="catalog/patterns/patterns-4.jpg" alt="patterns-4" width="280" /></a><br /><sub><code>patterns-4</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/patterns-5.c3d"><img src="catalog/patterns/patterns-5.jpg" alt="patterns-5" width="280" /></a><br /><sub><code>patterns-5</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/sky-broken-at-dawn.c3d"><img src="catalog/patterns/sky-broken-at-dawn.jpg" alt="sky-broken-at-dawn" width="280" /></a><br /><sub><code>sky-broken-at-dawn</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/sky-broken.c3d"><img src="catalog/patterns/sky-broken.jpg" alt="sky-broken" width="280" /></a><br /><sub><code>sky-broken</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/sky-clear.c3d"><img src="catalog/patterns/sky-clear.jpg" alt="sky-clear" width="280" /></a><br /><sub><code>sky-clear</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/sky-fair-at-night.c3d"><img src="catalog/patterns/sky-fair-at-night.jpg" alt="sky-fair-at-night" width="280" /></a><br /><sub><code>sky-fair-at-night</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/sky-fair.c3d"><img src="catalog/patterns/sky-fair.jpg" alt="sky-fair" width="280" /></a><br /><sub><code>sky-fair</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/sky-fog.c3d"><img src="catalog/patterns/sky-fog.jpg" alt="sky-fog" width="280" /></a><br /><sub><code>sky-fog</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/sky-hazy.c3d"><img src="catalog/patterns/sky-hazy.jpg" alt="sky-hazy" width="280" /></a><br /><sub><code>sky-hazy</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/sky-mackerel-at-dusk.c3d"><img src="catalog/patterns/sky-mackerel-at-dusk.jpg" alt="sky-mackerel-at-dusk" width="280" /></a><br /><sub><code>sky-mackerel-at-dusk</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/sky-mackerel.c3d"><img src="catalog/patterns/sky-mackerel.jpg" alt="sky-mackerel" width="280" /></a><br /><sub><code>sky-mackerel</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/sky-marine-from-above-at-sunset.c3d"><img src="catalog/patterns/sky-marine-from-above-at-sunset.jpg" alt="sky-marine-from-above-at-sunset" width="280" /></a><br /><sub><code>sky-marine-from-above-at-sunset</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/sky-marine.c3d"><img src="catalog/patterns/sky-marine.jpg" alt="sky-marine" width="280" /></a><br /><sub><code>sky-marine</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/sky-mist.c3d"><img src="catalog/patterns/sky-mist.jpg" alt="sky-mist" width="280" /></a><br /><sub><code>sky-mist</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/sky-overcast.c3d"><img src="catalog/patterns/sky-overcast.jpg" alt="sky-overcast" width="280" /></a><br /><sub><code>sky-overcast</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/sky-rain.c3d"><img src="catalog/patterns/sky-rain.jpg" alt="sky-rain" width="280" /></a><br /><sub><code>sky-rain</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/sky-storm.c3d"><img src="catalog/patterns/sky-storm.jpg" alt="sky-storm" width="280" /></a><br /><sub><code>sky-storm</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/water-harbour.c3d"><img src="catalog/patterns/water-harbour.jpg" alt="water-harbour" width="280" /></a><br /><sub><code>water-harbour</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/water-lake.c3d"><img src="catalog/patterns/water-lake.jpg" alt="water-lake" width="280" /></a><br /><sub><code>water-lake</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/water-pond.c3d"><img src="catalog/patterns/water-pond.jpg" alt="water-pond" width="280" /></a><br /><sub><code>water-pond</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/water-pool.c3d"><img src="catalog/patterns/water-pool.jpg" alt="water-pool" width="280" /></a><br /><sub><code>water-pool</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/water-rain.c3d"><img src="catalog/patterns/water-rain.jpg" alt="water-rain" width="280" /></a><br /><sub><code>water-rain</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/water-river.c3d"><img src="catalog/patterns/water-river.jpg" alt="water-river" width="280" /></a><br /><sub><code>water-river</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/water-sea-wind-18.c3d"><img src="catalog/patterns/water-sea-wind-18.jpg" alt="water-sea-wind-18" width="280" /></a><br /><sub><code>water-sea-wind-18</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/water-sea-wind-3.c3d"><img src="catalog/patterns/water-sea-wind-3.jpg" alt="water-sea-wind-3" width="280" /></a><br /><sub><code>water-sea-wind-3</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/water-sea-wind-9.c3d"><img src="catalog/patterns/water-sea-wind-9.jpg" alt="water-sea-wind-9" width="280" /></a><br /><sub><code>water-sea-wind-9</code></sub></td>
    <td align="center" width="33%"><a href="catalog/patterns/water-sea.c3d"><img src="catalog/patterns/water-sea.jpg" alt="water-sea" width="280" /></a><br /><sub><code>water-sea</code></sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="catalog/patterns/water-shore.c3d"><img src="catalog/patterns/water-shore.jpg" alt="water-shore" width="280" /></a><br /><sub><code>water-shore</code></sub></td>
  </tr>
</table>

## How this repository is kept

- `catalog/<package>/` is written by that package's script (`packages/<package>/scripts/catalog.mts`)
  in the [Constructive 3D repository](https://github.com/constructive-io/constructive-3d). Run it with `--render` and set
  `CONSTRUCTIVE3D_GALLERY` to the path to this checkout.
  It writes each picture and its scene. Do not edit them here.
- `starter/` holds the pictures of the starter's scenes.
- `readme/` holds pictures and logos used on the project's front page.
- `scenes/` is for larger examples: a scene, and its picture beside it under the same name.
- `./index.ts` regenerates this page with Node.js 22.18 or newer.

## Credits

This gallery grew out of [Vim3D](https://github.com/vim3d/vim3d). Thanks to its contributors for laying the groundwork.

Licensed under [BSD-3-Clause](LICENSE).
