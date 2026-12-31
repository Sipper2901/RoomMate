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

<table align="center"><tr><td align="center"><img src="docs/rum-en.webp" width="200" alt="Control a room"><br><sub><b>Control a room</b></sub></td><td align="center"><img src="docs/tegn-en.webp" width="200" alt="Draw on your phone"><br><sub><b>Draw on your phone</b></sub></td><td align="center"><img src="docs/katalog-en.webp" width="200" alt="119 pieces of furniture"><br><sub><b>119 pieces of furniture</b></sub></td><td align="center"><img src="docs/kamera-en.webp" width="200" alt="What do the cameras see?"><br><sub><b>What do the cameras see?</b></sub></td></tr><tr><td align="center"><img src="docs/varme-en.webp" width="200" alt="See the heat"><br><sub><b>See the heat</b></sub></td><td align="center"><img src="docs/strom-en.webp" width="200" alt="See the power"><br><sub><b>See the power</b></sub></td><td align="center"><img src="docs/afspil-en.webp" width="200" alt="Replay the day"><br><sub><b>Replay the day</b></sub></td><td align="center"><img src="docs/jul-en.webp" width="200" alt="Dressed for Christmas"><br><sub><b>Dressed for Christmas</b></sub></td></tr></table>

> **Status: first version.** Tried in only a few homes so far. Bugs and ideas are welcome in [Issues](https://github.com/Sipper2901/RoomMate/issues).

## What it does

🏠 **Builds the home for you.** Pick your areas and RoomMate makes rooms, doors, windows, furniture and lamps. Door and window sensors, TVs, speakers and robot vacuums are placed too, if they belong to an area.

💡 **Light like yours.** Every lamp lights its own room in the colour and brightness it has in real life.

👆 **One-tap control.** Tap a lamp to switch it. Hold a room for all its lights. Tap a room to zoom in and see every device.

❄️ **Something is different.** Get a message when the fridge or freezer is left open, when the freezer is too warm, or when the heating is on with a window open.

💧 **Too humid.** If a room is above 70% humidity for three hours, you get a message so you can air it before mould forms. A shower doesn't count, as it's gone before then. It needs a humidity sensor in the room. You choose the limit. You are also told if a room averages above 65% three days in a row, because that is where mould begins.

🪟 **Open a window.** If a room has too much CO₂ for 20 minutes, you get a message. It needs a CO₂ sensor in the room. You choose the limit.

🚰 **Shut off water, gas and power quickly.** Place the water valve, the gas valve and the fuse box on the plan, and write where they are. Everyone can then find them with one tap under *Find my thing*. If there is water on the floor or gas in the air, the message also tells you where to go.

🔧 **Shuts off the water by itself.** If you have a smart valve, choose it on the water valve. When there is water on the floor, you can close it with one tap in the message, or let RoomMate do it by itself (turn it on under *Alerts*). It checks that the valve really closed and never opens it again. If the valve is a switch, *off* must mean closed.

🪴 **Plants.** Place your plants on the plan, tap them, and enter how often they need water. You get one message a day when any of them is thirsty, and can tap *Watered* right in it. Under *Plants* in the menu, everyone at home can see which one is next. If you have a moisture sensor in the pot, choose it on the plant to be told when the soil is too dry. You can also enter how often they need feeding and repotting. Feeding is only due in spring and summer.

🥶 **Risk of frost.** If a room is below 3 °C for half an hour, you get a message before the pipes freeze. It needs a thermostat or a temperature sensor in the room. You choose the limit.

🚪 **When the last one leaves.** If something is open, unlocked or on five minutes later, you get a message and can shut down with one tap.

📄 **Insurance list.** Everything of value, room by room, with price, serial number and pictures from [FixMate](https://github.com/Sipper2901/FixMate). Print the list or download it for a spreadsheet.

🪟 **Doors and windows that open.** If a door or window has a sensor, it swings open in the home when it is open. If the sensor is missing, tap *Edit* and then the door, and choose it.

🌡️ **Overview.** Open doors and windows show on the home, and the thermometer colours rooms by temperature.

⏪ **Replay the day.** Drag the timeline and see lights, doors and who was home during the last 24 hours.

🚨 **Warnings.** A room flashes red for smoke, water or gas, and the home tells you when a door has been open for a long time.

🌙 **Good night check.** One tap shows open doors and windows, unlocked locks and lights and TVs left on. *Turn off and lock* handles the rest.

🔔 **Messages on your phone.** Get a message about smoke, water and gas, about doors left open, and a good night check at bedtime. It works when RoomMate is closed too.

🔎 **Find my thing.** Write down where the drill is kept, and the home shows you the cabinet. Or ask Assist: *Where do we keep the drill?*

🔋 **Things that need a look.** Low batteries and devices without a connection are shown on the home, right where they are. Tap the eye in the list to hide a warning.

⚡ **Power.** See what is using power right now. The more it uses, the brighter it glows.

🧍 **Who is home.** Small figures stand by the door when you are home. Can be turned off.

🎛️ **Buttons.** Put your scenes and scripts above the home. With *Good night* the lights go out as a wave through the rooms.

✏️ **Draw on your phone.** Drag rooms into place, drag a wall, and furnish a room with one tap. Rooms can be rectangles, L-shaped or have a slanted wall. All your devices are in a list, and *Add them all* puts them in the right rooms.

📍 **Walk around with the phone.** Aim at the floor below a light and tap *Place here*. *Blink* shows you which light it is.

🤖 **The robot vacuum's route.** If the robot shares its map, the route is drawn on the floor. Otherwise it drives around in the room it reports.

🏖️ **Vacation lights.** The lights turn on and off as in a normal week when nobody is home. It runs in Home Assistant, even with no screen open.

🖥️ **Wall panel.** The screen goes dark at night, and shows the room where a door opens or a light turns on.

🛋️ **119 pieces of furniture and things.** Sofas, kitchen, bathroom, workshop, garden, cars and bikes, with wood, fabric, leather and metal that look the part. Pick a colour and see it right away. Small things place themselves on top of the table.

<p align="center"><img src="docs/ting.webp" width="640" alt="A selection of the furniture"></p>

🔎 **Get 3D models, including well-known brands.** Search right inside RoomMate, for example *IKEA shelf*, and add the model with one tap. *Change look* on a lamp or speaker searches for the device's own brand, and you can still control it. You can also upload your own GLB file.

📷 **See what your cameras cover.** Set angle and range, and drag the dot to turn the camera. The view stops at the walls, and every room shows how much of it is covered. Add planned cameras before you buy them.

📐 **Use your floor plan.** Import a picture and tap *Find the rooms*. Choose what to bring in from a file, rub things out of the picture, and change sizes, names and furniture afterwards. Download your home again as a floor plan with measurements and furniture.

🤖 **Let an AI read the plan.** Claude, ChatGPT, Gemini or a local AI can find rooms, names, sizes, doors, windows and furniture for you. It uses the AI you already have in Home Assistant.

📸 **A floor plan from photos.** Take photos of the rooms and get a draft of your home with rooms and furniture.

🧹 **A floor plan from the robot vacuum.** Use the robot's own map, or start it, and get your home at real size.

📱 **Fits the screen.** Phone, iPad in both directions, computer and wall panel each get their own layout. Make buttons and text larger or smaller on each screen under **⋯**.

🧭 **Size and direction.** Enter a Danish address or use Home Assistant's own location, and the home gets the right outer size and the sun comes from the right side. With your own free BBR key you also get the build year and area (Denmark only).

🏘️ **More homes.** Make another one for the summer house or for trying things out, and give it its own item in the sidebar.

🎄 **Seasons and weather.** Day and night follow the sun, and snow and rain follow your weather service. The home is decorated for Christmas, New Year, Easter and Halloween. Decorations can be turned off.

🛡️ **FixMate.** If you use [FixMate](https://github.com/Sipper2901/FixMate) 0.3.0 or later, tap a device to see when it was bought and when the right to claim and the warranty end. One more tap opens the receipt.

🍽️ **MenuMate.** If you use [MenuMate](https://github.com/Sipper2901/MenuMate), tonight's dinner is shown at the top. They are two separate projects, and RoomMate works fine without it.

🇬🇧 🇩🇰 **English and Danish.** RoomMate follows the language of your Home Assistant. Other languages get English.

🎨 **Your own look.** Choose colour, style and light or dark under **⋯**.

If a device is unavailable, you can see when Home Assistant recorded that state if known. Tap the name for details.

## ✨ All Mate apps in one

Open **✨ → Customize home** to choose favorites, large text, simple view, today’s schedule and monthly savings. These settings apply across updated Mate apps for your account in this browser. Simple view puts remaining shortcuts under **All tools**. Use **Reset layout** to return to defaults.

Tap ✨ at the top. The menu is the same in all seven apps and only shows what your apps can use.

- ☀️ **Today.** The most important things from every app in one place. In the evening it also shows what is open or on before you go to bed.
- 📷 **Scan anything.** Take a photo of a receipt, a bottle, a filament spool, a parcel message or a rating plate, and the right app opens with the fields filled in. It needs an AI that can read photos. The photo is only sent to the one you have chosen in Home Assistant.
- 🎉 **Guests** and 🧳 **We're going away.** One tap gets every app ready for your guests, or puts the home on pause until you are back.
- 💰 **Saved.** What the apps have saved you this month and this year. Estimates are marked.
- 🔔 **Notifications.** Quiet at night, wait until I'm home, and several messages gathered into one. Smoke, water, timers and other urgent things always get through.
- 🔎 **Search everything.** Type *drill*, for example, and it looks through all your Mate apps at once.
- 📅 **The week ahead.** Bins, appointments, tasks, dinners, birthdays and warranties for the next seven days. Choose a phone to get it as one weekly message too.
- ↩️ **Undo.** When you delete something, a button right afterwards puts it back.
- 🚀 **Get started.** See what the app has found in your Home Assistant and set it up with one tap.
- 🌙 **Good night.** The last things before bed: what is open or switched on, what happens tomorrow, and what needs to come out of the freezer.
- 🩺 **Health check.** One tap shows whether all your apps are well and what you can do if something isn't. If an app can't save or fetch data for a day, you're told on the phone you choose.
- 💾 **Backup of all apps.** One tap gives you one file with everything from all your Mate apps, including photos, receipts and 3D models. When you import it again, you first see what is in it and choose which apps to use it for. Passwords and keys are not included. Keep the file where only you can get to it.
- 🗓️ **Automatic backup.** Switch it on, and a backup is saved every week in the folder `mates_backup` next to your configuration. The four newest are kept. Tap *Try* to see whether one works without changing anything. Download a copy to your computer now and then, because the folder is on the same disk.

### Ask Mate and privacy

Open ✨ → Ask Mate. Try *What is happening tomorrow?* or *What is urgent?* You can also pick one of six buttons. Answers use the summary already loaded. Your question stays in the browser. Overlaps mean identical start times in the weekly summary. The assistant does not change settings.

Check the selected image provider under ✨ → Privacy before scanning. Images may leave your home. Mate keeps up to four temporary scans in memory. Each scan is available only to its user for up to five minutes. Receipts forwarded to an app follow that app’s retention rules.

On a shared screen you can hide details in the card. This is a display preference. Use an account with appropriate permissions on shared devices.

```yaml
type: custom:mates-card
private: true
```

Update all installed Mate apps together, restart Home Assistant and reload the browser. Restoring requires confirmation. Select the file again if another preview has replaced it or an hour has passed. Keep backups private. Use only fictional information in bug reports.

### Plan across apps

Open **✨ → Shared plans**, choose Guests, Before a trip or Maintenance, and pick a date in the next seven days. The checklist adapts to connected apps and shows that day's weekly entries. Arrows open apps with dedicated panels.

Checking a step only updates the list. Checks are local to your account in this browser by default. Without local storage, local checks last only while the window is open.

**For multiple devices**, choose **Sync on this device → Enable sync** in Shared plans on each device using the same Home Assistant account. Local checks are added to existing account checks. Home Assistant stores checked steps by date and list for your account, without appointment text. The window covers today and the next six days.

With sync enabled, open lists on the same account automatically show checks added or removed on other devices. Select **Show remaining steps only** to hide completed items. Turn the filter off to change a check.

You can also select **Refresh checks**. After a connection failure, refresh and verify your change. **Use this browser only** starts a blank local list and keeps account checks. If the option is missing, update all installed Mate apps and restart Home Assistant.

In **✨ → The week**, filter by app or show simultaneous starts. The marker requires the same date and time in at least two apps. It does not compare durations.

### Shared menu access

As a Home Assistant administrator, open ✨ → Privacy → Shared menu access. Select an account and save one of these options.

- **Standard access** is the default for existing and new accounts.
- **Count only** shows the number of important items today. The server omits details and blocks shared menu actions, searches and scans.
- **Count only for 1, 8 or 24 hours** blocks access automatically when time runs out.
- **No access** also hides the count.

These controls apply to ✨ and mates-card across updated apps. Administrators retain access. They do not restrict individual apps, notifications or other Home Assistant features. Close existing views after changing access because previously loaded data may remain visible until the next refresh. Update all installed Mate apps together before use.

Open ✨ → Try examples to find overlapping events in a fictional calendar without changing anything in your home.

In **Health check**, copy a report containing fixed categories and counts. It excludes names, entity IDs and log text. Review it before sharing.

## Together with the other Mate apps

- ⚡ **[WattMate](https://github.com/Sipper2901/WattMate) at the bottom.** See use and price right now on a bar. Tap it for prices and machines, or tap the dishwasher in the home to start it.
- 📍 **See it on the thing.** The running washer from [WattMate](https://github.com/Sipper2901/WattMate), the printer from [PrintMate](https://github.com/Sipper2901/PrintMate), tasks from [FixMate](https://github.com/Sipper2901/FixMate) and the bin to put out from [PostMate](https://github.com/Sipper2901/PostMate) get a badge in the home. The device on the thing must be the same in both apps.
- 📋 **Today.** The button at the top gathers it all, also dinner from [MenuMate](https://github.com/Sipper2901/MenuMate) and orders from [BarMate](https://github.com/Sipper2901/BarMate). A tap opens the right app.

You don't need the other apps. If one isn't installed, anything that belongs to it isn't shown at all.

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
wall: true        # optional: use the card as a wall panel
```

In a view of the type *Panel* the card fills the screen.

## 3D models

You find them under **the pencil → Thing → Get 3D**. Your Home Assistant downloads them and keeps them in the `roommate/models` folder.

| Library | Contents | Key |
|---|---|---|
| [Poly Haven](https://polyhaven.com) | Realistic furniture and things, free to use | None |
| [Sketchfab](https://sketchfab.com) | A large selection made by users, including well-known brands | Free |
| [Poly Pizza](https://poly.pizza) | Simple, light models | Free |

Add the keys under **Settings → Devices & services → RoomMate → Configure**. On sketchfab.com it is called *API token* and is under *Settings → Password & API*.

RoomMate contains no branded products. The models are made by users of those sites, and each has its own licence. You can see it, and who made the model, on the thing itself and under **⋯ → 3D models**. Some are for private use only, so check the licence before you share pictures of your home.

## File types

| | Can be read | Can be downloaded |
|---|---|---|
| **The whole home** | JSON from RoomMate | JSON |
| **Floor plan** | JPG, PNG, WebP, GIF, BMP, SVG, and HEIC on iPhone and iPad | PNG, PDF (A4) and SVG |
| **Your own 3D model** | GLB, up to 40 MB | – |

PDF, Word and files from drawing programs can't be read. Take a screenshot of the plan instead.

## Let an AI read the floor plan

1. Add Anthropic (Claude), OpenAI (ChatGPT), Google Gemini, Ollama or another AI under **Settings → Devices & services**, and create an *AI Task* in it.
2. Import the picture in RoomMate and tap **Let an AI read the plan**.
3. Check sizes and names, and tap **Save**.

Use a clear picture with one floor. A local AI must be able to see pictures and is often less precise than the big ones. With Claude, ChatGPT and Google, each reading may cost a little on your own account.

## A floor plan from photos

No drawing? Choose **⋯ → Make a floor plan from photos**. Take one or two photos of each room on the floor, 8 at most, and add names and sizes if you can. The AI makes a draft with rooms, doors and furniture for you to adjust. Without sizes, they are an estimate.

## A floor plan from the robot vacuum

Choose **⋯ → Make a floor plan with the robot vacuum**. If the robot already has a map, tap **Use the map**. If not, tap **Start the robot and make a new map**, open the doors, and keep the page open until it's done.

It works with Roborock and with robots whose map is in Home Assistant as an image or a camera. With Roborock, and with maps that have `calibration_points`, sizes come by themselves. Otherwise you enter how many metres the picture is across. The robot only sees the floor it can reach, so rooms come out a little smaller where there are cabinets and sofas. The map lies under the drawing, so you can drag the walls into place.

## Vacation lights

Turn on **Vacation lights** under **⋯**, or use the switch *RoomMate Vacation lights* in an automation. RoomMate remembers when the lights were on during the past week and repeats it, a few minutes off. Nothing happens until every person in Home Assistant has left, and it stops when the first one is back. With less than a week of history, the days there are get repeated. With none at all, RoomMate makes an ordinary evening: the living room turns on when it gets dark, and the bedroom turns off last. Lamps on a smart plug are included too when they are drawn as a lamp.

## Messages on your phone

Choose **⋯ → Messages on your phone** and tick the phones that should get them. Tap **Send a test** to see that it works. How long something may stay open is set under **the pencil → More**. The good night check is only sent when someone is home and there is something to do. *Something is different* and *When the last person leaves* are on from the start and can be turned off in the same place. The *Turn off and lock* button in the message turns off lights and TVs and locks the doors.

## Actions

| Action | What it does |
|---|---|
| `roommate.good_night` | Turns off lights and TVs and locks. Answers what is open. With `shut_down: false` it only answers |
| `roommate.cosy_lights` | Warm, dimmed lights in the living room, kitchen and hall |
| `roommate.find_thing` | Answers where a thing is kept |

## Walk around with the phone

Open the pencil on your phone and choose **Thing → Your devices → Walk around with the phone**. Tap the map where you stand, then aim at the red mark. After that, aim at the floor below each thing. The camera needs Home Assistant to be opened on an https address. Without it you can tap the map instead. The camera picture stays on the phone and is not saved.

## The robot vacuum's route

The route is shown for Roborock and for robots whose map is in Home Assistant with `vacuum_position` or `robot_position`. RoomMate uses the dock's place on the plan, so put the robot where it charges. If the route is turned the wrong way, select the robot in the drawing tool and turn its map.

## Change and delete

Everything on the plan can be changed, also after an import. **Thing → On the plan** lists everything on the floor, to delete one by one or all at once. Tap a room to enter its width and depth, and the rest of the home follows. Under **More** you can enter the outer size of the home. The arrow at the top undoes.

## Build year and area from BBR (optional, Denmark)

1. Create a user at [administration.datafordeler.dk](https://administration.datafordeler.dk) and make an IT system with an API key. It is free.
2. Enter the key under **Settings → Devices & services → RoomMate → Configure**.
3. Search for your address under **⋯ → Get the home's size and direction**. A new key works after about 15 minutes.

## Start over, save and delete

Tap **⋯** at the top right. Here you can switch homes, start over, import a plan or floor plan, download the home as a file, and delete it. The latest home can be restored if you change your mind.

## Good to know

- **Diagnostics:** if something is wrong, open *Settings → Devices & services → RoomMate → ⋮ → Download diagnostics*. The file shows how the app is set up, but no names, addresses, notes or codes.
- Only administrators can change the home. Everyone at home can view it and control devices.
- The plan is kept in your Home Assistant and is part of your backups. RoomMate sends nothing out of your home unless you search or use an online AI. When you search for 3D models, your search words go to the libraries above, and your phone loads small pictures from them. When you search under *Get the home's size and direction*, the address is sent to the Danish [address service](https://adressevaelger.dk), the coordinates to an Overpass server (overpass.private.coffee) with data from [OpenStreetMap](https://www.openstreetmap.org/copyright), and with your own key the address id to [Datafordeleren](https://datafordeler.dk). The address isn't saved.
- The warnings and messages do not replace a real smoke alarm. They need Home Assistant, the network and the phone to work.
- If you ask an AI to read a floor plan or photos of the rooms, the pictures are sent to the AI you pick. With Ollama they stay at home if it runs there. They sit briefly in your media folder and are deleted when the AI has answered.
- Anyone who can sign in to your Home Assistant can see the home. A floor plan photo is only sent to administrators.
- Delete your homes in RoomMate's menu before you remove RoomMate if you want them gone. Otherwise they are kept.
- A RoomMate file holds room names, devices and any floor plan photo. Think about who you share it with.
- Camera coverage is worked out from the numbers you set. Furniture, height and darkness aren't included, so treat it as an estimate.
- A RoomMate file doesn't contain the 3D models themselves. If you import it in another Home Assistant, you can get them again under **⋯ → 3D models**.
- Locks and garage doors open Home Assistant's own dialog, so a stray tap doesn't unlock anything. A smart plug asks before it is turned off.
- Vacation lights make the home look lived in, but they are not an alarm. Try it before you leave.

## Limitations

- A room is a rectangle where one corner can be cut off, as an L or with a slanted wall. Doors and windows can't sit on the slanted wall.
- The good night check never closes doors, windows or gates. That has to be done by hand.
- *Find the rooms* works best on a clear floor plan with thick walls and one floor per picture. Open-plan rooms often need adjusting.
- Walls are cut away so you can see in. There is no roof.
- Large 3D models can make the home slow on an older phone. Models over 40 MB are refused, and Draco-compressed files can't be read.
- If the robot's map can't be read, it just drives around the room. That is not its real route.
- *Walk around with the phone* usually lands within half a metre. Move the thing afterwards if it must be exact.

## Development

```sh
npm ci && npm run build && npm test
pip install -r requirements_test.txt && pytest tests
```

The card's code is in `src/` and the built file in `custom_components/roommate/frontend/`.

## License

[MIT](LICENSE). Licenses for bundled libraries are in [THIRD_PARTY_LICENSES](custom_components/roommate/frontend/THIRD_PARTY_LICENSES.txt).

## Get started with ✨

Select **Get started** to try a fictional day and choose beginner or expert view in the shared menu. Use **Personalize** to adjust it later.

**Together** combines today's agenda, urgent updates and your due PostMate tasks. Link your account to a person to see your tasks. See drinks for planned meals or choose a guest menu. Enter runtime, kWh and a deadline for a WattMate price estimate for cooking or printing. Nothing starts automatically. Check spare part and model name matches manually. FixMate tasks appear in RoomMate rooms linked to the relevant area. Update connected apps for all suggestions.

**My data** can copy your layout, portion samples, models, work list, stock and projects between devices. Compare copies, save a selected list to your account and download it on another device in the same installation. Reopen the list. Transfers are manual and replace the entire selected copy.

## Safer changes

Enable automatic sync separately on each device and for each of the five lists. This shares the entire list through your account while open. Checks run on changes, reconnection and every 30 seconds in a visible tab. Conflicts preserve both copies. Choose one in **✨ → My data** and reopen the list. Layout transfers remain manual.

**Undo** restores the last local copy. Repair keeps the damaged copy locally and restores the previous list or an empty list. Repair disables sync.

Before a shared restore, a separate verified copy of current app data is saved in the installation. It is replaced at the next restore and does not rotate weekly copies. Local browser lists are outside the app backup.

## Suggestions for you

Room plan uses temperature, humidity, CO₂ and window state for suggestions. Scores depend on available readings.

Choose **Show first** or **Hide category** in the planner. Preferences are stored locally per user and can be reset. Suggestions use no external AI and send no notifications.

## Customize the planner

Open **Get started → Try demo** to practice with fictional data. Close the demo to return. **Beginner** collapses most sections and **Expert** opens all of them. Use ☆ next to a section to add a shortcut. Large text, high contrast and shortcuts are remembered for your account in this browser.

### Transfer your view

Under **Get started → Transfer or reset view**, download shortcuts, mode, text size and contrast as JSON. Load the file in the same app on another device. No lists or user IDs are included. Undo a transfer or reset while the planner is open.

## Planner and personal data

Optionally sync your view and family profiles across devices on your account. Nicknames, interests and tastes are shared across Mate apps for the same user. List drafts stay in the browser. Under **Local backup**, export or restore an individual list. The file contains private text. Restoring turns off sync for that list.

Save up to six browser-local sketches in **Compare layouts**. Move furniture in the editor between sketches. Outlines are simplified. Keep a separate backup of your 3D plan.
