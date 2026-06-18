# Minecraft Hardcore Heart Follower Goal Widget for StreamElements

![License](https://img.shields.io/github/license/CharlesJGantt/Hardcore-Minecraft-Heart-Bar-Follower-Goal-Widget-For-StreamElements)
![Version](https://img.shields.io/github/v/release/CharlesJGantt/Hardcore-Minecraft-Heart-Bar-Follower-Goal-Widget-For-StreamElements)
![Stars](https://img.shields.io/github/stars/CharlesJGantt/Hardcore-Minecraft-Heart-Bar-Follower-Goal-Widget-For-StreamElements)

A custom StreamElements widget that replaces the traditional follower goal progress bar with a Minecraft-inspired Hardcore heart display.

Built for OBS Studio and StreamElements overlays.

[![Preview](preview.png)](preview.png)

## Features

* Minecraft Hardcore-style follower goal
* Custom pixel-art heart assets
* 25 total hearts by default
* Automatically wraps after 13 hearts
* Filled hearts use a custom PNG image
* Empty hearts can use either a custom image or lightweight outline hearts (`♡`)
* Randomized empty-heart animations with scaling, brightness, and bounce effects
* Uses the **Press Start 2P** font
* Supports automatic rolling goals (for example: 500 → 525 → 550 followers)
* Updates automatically from StreamElements follower events
* Fully self-contained HTML, CSS, JavaScript, Fields JSON, and Data JSON
* Designed for OBS Studio and StreamElements overlays

---

## Preview

| State         | Description                           |
| ------------- | ------------------------------------- |
| Filled Hearts | Represent completed follower progress |
| Empty Hearts  | Represent remaining followers needed  |
| Header        | Displays `Follower Goal 18/25`        |

---

## Requirements

* StreamElements account
* OBS Studio
* StreamElements overlay
* Twitch account connected to StreamElements

---

## Installation

### 1. Create a StreamElements Overlay

In StreamElements:

1. Open the StreamElements Dashboard.
2. Navigate to **Streaming Tools → Overlays**.
3. Create a new overlay or edit an existing overlay.
4. Set the overlay resolution to:

```text
1920 × 1080
```

5. Click **Add Widget → Static / Custom → Custom Widget**.

---

### 2. Configure Heart Assets

This widget uses heart assets hosted directly from GitHub.

No asset uploads are required.

**Filled Heart**

```text
https://github.com/CharlesJGantt/Hardcore-Minecraft-Heart-Bar-Follower-Goal-Widget-For-Streamlabs/blob/main/assets/hc-heart.png?raw=true
```

**Optional Empty Heart**

```text
https://github.com/CharlesJGantt/Hardcore-Minecraft-Heart-Bar-Follower-Goal-Widget-For-Streamlabs/blob/main/assets/unfilled-heart.webp?raw=true
```

> [!NOTE]
> By default, the widget uses lightweight text-based outline hearts (`♡`) for unfilled slots.
>
> If you prefer a more authentic Minecraft look, enable `useEmptyImage` and use the optional `unfilled-heart.webp` asset instead.

These URLs are preconfigured in `fields.json`.

If you would like to use custom heart images, replace the values for:

* `filledHeartUrl`
* `emptyHeartUrl`

with your own direct image URLs.

GitHub `?raw=true` URLs and `raw.githubusercontent.com` URLs both work for public repositories.

---

### 3. Copy Widget Files

Replace the contents of each StreamElements tab with the corresponding repository file:

| StreamElements Tab | Repository File |
| ------------------ | --------------- |
| HTML               | `html.html`     |
| CSS                | `css.css`       |
| JavaScript         | `js.js`         |
| Fields             | `fields.json`   |
| Data               | `data.json`     |

Save the widget.

---

### 4. Configure Widget Settings

After saving, open the widget settings panel.

Recommended defaults:

```text
Goal Title: Follower Goal
Total Hearts: 25
Goal Step: 25
Auto Advance Goal: Enabled
Use Empty Image: Disabled
```

---

### 5. Add the Overlay to OBS

1. Copy the StreamElements overlay URL.
2. In OBS Studio, add a new **Browser Source**.
3. Paste the overlay URL.

Recommended Browser Source settings:

```text
Width: 1920
Height: 1080
FPS: 60
```

Enable:

* Refresh browser when scene becomes active

Disable:

* Shutdown source when not visible

If changes do not appear immediately:

* Right-click the Browser Source
* Select **Refresh Cache**

---

## Configuration

Most configuration options are available through the widget Fields panel.

### Available Options

| Setting           | Description                 | Default         |
| ----------------- | --------------------------- | --------------- |
| `goalTitle`       | Widget header text          | `Follower Goal` |
| `totalHearts`     | Total hearts displayed      | `25`            |
| `goalStep`        | Followers required per goal | `25`            |
| `autoAdvanceGoal` | Automatically advance goals | `true`          |
| `filledHeartUrl`  | Filled heart image URL      | GitHub URL      |
| `emptyHeartUrl`   | Empty heart image URL       | GitHub URL      |
| `useEmptyImage`   | Use image instead of `♡`    | `false`         |

---

## Demo

See the widget in action during live streams:

🎮 Twitch: https://www.twitch.tv/AndyTheMakerMC

### Live Stream Schedule

* Monday — 7:00 PM Eastern
* Wednesday — 7:00 PM Eastern
* Friday — 7:00 PM Eastern
* Saturday — 7:00 PM Eastern

---

## How It Works

StreamElements provides follower information through custom widget events:

```javascript
onWidgetLoad
onEventReceived
onSessionUpdate
```

The widget receives follower data from:

```javascript
session.data['follower-total']
```

New followers trigger:

```javascript
listener === 'follower-latest'
```

The widget calculates progress:

```javascript
const progress = current / target;
```

The percentage is converted into hearts:

```javascript
const filledHearts = Math.floor(progress * totalHearts);
```

Each heart slot is generated dynamically:

* Filled hearts use the custom image.
* Empty hearts use either a custom image or the `♡` character.
* Empty hearts animate independently using randomized timing.

The widget redraws automatically whenever follower data changes.

---

![In-Game Screenshot](in-game-screen.png)

## Customization

### Change the Number of Hearts

Update:

```json
"totalHearts": 25
```

### Change the Widget Title

Update:

```json
"goalTitle": "Follower Goal"
```

### Change Goal Increment Size

Update:

```json
"goalStep": 25
```

Examples:

```text
25 followers
50 followers
100 followers
```

### Use Different Heart Images

Replace the values in the widget settings:

```json
"filledHeartUrl": "https://example.com/my-heart.png"
```

```json
"emptyHeartUrl": "https://example.com/my-empty-heart.webp"
```

Image URLs must point directly to the image file itself.

Standard GitHub URLs will not work:

```text
❌ https://github.com/.../blob/main/image.png
```

Use one of these formats instead:

```text
✅ https://github.com/.../blob/main/image.png?raw=true
```

or:

```text
✅ https://raw.githubusercontent.com/.../main/image.png
```

GitHub serves raw files from `raw.githubusercontent.com` or via the `?raw=true` parameter.

---

## Troubleshooting

### Hearts Do Not Appear

Verify:

* The image URLs point directly to image files.
* The widget has been saved.
* The Browser Source cache has been refreshed.

### Widget Does Not Update

Verify:

* Your Twitch account is connected to StreamElements.
* The overlay URL is correct.
* OBS Browser Source is online.

### Changes Do Not Update

Refresh the Browser Source cache:

1. Right-click the Browser Source.
2. Select **Refresh Cache**.

### JSON Errors

The **Fields** and **Data** tabs require valid JSON.

Common issues:

* Missing commas
* Trailing commas
* Single quotes instead of double quotes

The default Data tab should contain:

```json
{}
```

### Font Does Not Match

The widget imports Press Start 2P directly from Google Fonts:

```css
@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
```

If Google Fonts are blocked, replace:

```css
font-family: 'Press Start 2P', monospace;
```

with another font.

---

## License

This project is licensed under the MIT License.

See `LICENSE` for details.

---

## Developed by Charles J. Gantt for Andy The Maker

This widget was originally developed for the **Andy The Maker** Twitch channel and is part of the broader Andy The Maker streaming ecosystem.

Andy The Maker creates Minecraft content focused on:

* Minecraft Hardcore Survival
* The Forgelands long-term survival world
* The Ancient Lands archaeology series
* Live streams and community-driven adventures
* World-building, lore, and large-scale infrastructure projects

If you enjoy this widget, consider following the channel and supporting future development.

### Follow Andy The Maker

* 🌐 https://www.AndyTheMakerMC.xyz
* 🎮 https://www.twitch.tv/AndyTheMakerMC
* ▶️ https://www.youtube.com/@AndyTheMakerMC
* 📸 https://www.instagram.com/AndyTheMakerMC
* 🎵 https://www.tiktok.com/@AndyTheMakerMC
* 🐦 https://x.com/AndyTheMakerMC
* 👥 https://www.facebook.com/AndyTheMakerMC

### Support the Channel

* ❤️ Patreon: https://www.patreon.com/AndyTheMakerMC
* ☕ Ko-fi: https://ko-fi.com/AndyTheMakerMC
* 💰 Tip: https://streamelements.com/andythemakermc/tip

Your support helps fund:

* Stream assets and widget development
* Minecraft worlds and server infrastructure
* Community events and challenges
* New videos, live streams, and tutorials

Thank you for being part of the Andy The Maker community.
