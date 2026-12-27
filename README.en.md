<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/logo-wide-dark.en.svg"><img src="docs/logo-wide.en.svg" alt="RoomMate" width="460"></picture></p>

<p align="center"><b>Your home as a living dollhouse in Home Assistant.</b><br>Tap a lamp to switch it on, see which door is open, and rearrange the house on your phone.</p>

<p align="center">
<a href="https://github.com/Sipper2901/RoomMate/releases/latest"><img alt="Version" src="https://img.shields.io/github/v/release/Sipper2901/RoomMate?label=version&color=2a55c8"></a>
<a href="https://github.com/Sipper2901/RoomMate/actions/workflows/tests.yml"><img alt="Tests" src="https://img.shields.io/github/actions/workflow/status/Sipper2901/RoomMate/tests.yml?branch=main&label=tests"></a>
<img alt="Home Assistant 2026.2+" src="https://img.shields.io/badge/Home%20Assistant-2026.2%2B-18bcf2">
<a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/MIT-ff7a1a"></a>
</p>

*[Dansk version](README.md)*

<img src="docs/hero-en.webp" width="100%" alt="The home from day to night: the sun sets, lamps come on room by room and the terrace door opens">

<p align="center">

[Install](#install) · [Get started](#get-started) · [Dashboard](#on-your-own-dashboard) · [Limitations](#limitations)

</p>

<table align="center"><tr><td align="center"><img src="docs/rum-en.webp" width="200" alt="Control a room"><br><sub><b>Control a room</b></sub></td><td align="center"><img src="docs/tegn-en.webp" width="200" alt="Draw on your phone"><br><sub><b>Draw on your phone</b></sub></td><td align="center"><img src="docs/varme-en.webp" width="200" alt="See the heat"><br><sub><b>See the heat</b></sub></td><td align="center"><img src="docs/jul-en.webp" width="200" alt="Christmas time"><br><sub><b>Christmas time</b></sub></td></tr></table>

> **Status: first version.** Tried in only a few homes so far. Bugs and ideas are welcome in [Issues](https://github.com/Sipper2901/RoomMate/issues).

## What it does

🏠 **Builds the home for you.** Pick your areas and RoomMate makes rooms, doors, windows, furniture and lamps. Door and window sensors, TVs, speakers and robot vacuums are placed too, if they belong to an area.

💡 **Light like yours.** Every lamp lights its own room in the colour and brightness it has in real life.

👆 **One-tap control.** Tap a lamp to switch it. Hold a room for all its lights. Tap a room to zoom in and see every device.

🌡️ **Overview.** Open doors and windows show on the home, and the thermometer colours rooms by temperature.

✏️ **Draw on your phone.** Drag rooms into place, drag a wall, and furnish a room with one tap. All your devices are in a list, and *Add them all* puts them in the right rooms.

📐 **Use your floor plan.** Import a picture of it and tap *Find the rooms*. Get your home back out as a RoomMate file or as an ordinary floor plan with measurements.

🧭 **Size and direction.** RoomMate can look up the building on an open map, so the home gets the right outer size and the sun comes from the right side.

🏘️ **More homes.** Make another one for the summer house or for trying things out, and give it its own item in the sidebar.

🎄 **Seasons and weather.** Day and night follow the sun, and snow and rain follow your weather service. The home is decorated for Christmas, New Year, Easter and Halloween. Decorations can be turned off.

🍽️ **MenuMate.** If you use [MenuMate](https://github.com/Sipper2901/MenuMate), tonight's dinner is shown at the top. They are two separate projects, and RoomMate works fine without it.

🇬🇧 🇩🇰 **English and Danish.** RoomMate follows the language of your Home Assistant. Other languages get English.

## Install

<p align="center"><a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=Sipper2901&repository=RoomMate&category=integration"><img src="docs/add-to-home-assistant.en.svg" alt="Add RoomMate to Home Assistant" width="340"></a></p>

The button needs Home Assistant 2026.11 or newer, which has the **Marketplace** built in.

1. Press the button, download RoomMate and restart Home Assistant.
2. Go to **Settings → Devices & services → Add integration** and choose **RoomMate**.

<details><summary>Older Home Assistant (2026.2 to 2026.10)</summary>

Open HACS → ⋮ → *Custom repositories*, paste `https://github.com/Sipper2901/RoomMate` and choose the type *Integration*. Then continue as above.

</details>

## Get started

1. Open **RoomMate** in the sidebar.
2. Tap **Build from my areas** and pick the areas that are rooms in your home.
3. Tap the pencil and drag the rooms into place. Tap **Save**.

It works best when your devices belong to areas, and the areas to floors, in Home Assistant.

## On your own dashboard

```yaml
type: custom:roommate-card
floor: Ground floor   # optional: start on this floor
height: 500           # optional: height in pixels
home: Summer house    # optional: always show this home
```

In a view of the type *Panel* the card fills the screen.

## Start over, save and delete

Tap **⋯** at the top right. Here you can switch homes, start over, import a plan or floor plan, download the home as a file, and delete it. The latest home can be restored if you change your mind.

## Good to know

- Only administrators can change the home. Everyone at home can view it and control devices.
- The plan is kept in your Home Assistant and is part of your backups. RoomMate sends nothing out of your home unless you tap *Search* under *Get the home's size and direction*. Then the coordinates of the place are sent to an Overpass server (overpass.private.coffee) with data from [OpenStreetMap](https://www.openstreetmap.org/copyright).
- Anyone who can sign in to your Home Assistant can see the home. A floor plan photo is only sent to administrators.
- Delete your homes in RoomMate's menu before you remove RoomMate if you want them gone. Otherwise they are kept.
- A RoomMate file holds room names, devices and any floor plan photo. Think about who you share it with.
- Locks and garage doors open Home Assistant's own dialog, so a stray tap doesn't unlock anything. A smart plug asks before it is turned off.

## Limitations

- Rooms are rectangles. Make an L-shaped room from two rooms with an *Opening* between them.
- *Find the rooms* works best on a clear floor plan with thick walls and one floor per picture. Open-plan rooms often need adjusting. PDF can't be read, but a screenshot can.
- Walls are cut away so you can see in. There is no roof.
- The robot vacuum moves around the room while cleaning, but not along its real route.

## Development

```sh
npm ci && npm run build && npm test
pip install -r requirements_test.txt && pytest tests
```

The card's code is in `src/` and the built file in `custom_components/roommate/frontend/`.

## License

[MIT](LICENSE). Licenses for bundled libraries are in [THIRD_PARTY_LICENSES](custom_components/roommate/frontend/THIRD_PARTY_LICENSES.txt).
