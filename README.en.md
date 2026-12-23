[中文](README.md) | **English**

# MORPH · Three 3D art worlds you play with your hands

**Try it online:** https://sjiayi093-debug.github.io/morph-interactive-art/

Open the page, allow the camera, and change what you see with your hands. No camera? Mouse, touch and keyboard work too. Hand tracking runs on your own device and no video is uploaded.

![Liquid Couture](docs/media/couture.jpg)

## At a glance (STAR)

| | |
| --- | --- |
| **Situation** | Web art is mostly for looking, clicking or swiping; gesture interaction often needs an app or hardware; people worry that camera video leaves their device. |
| **Task** | Make it playable with hands in a browser: one gesture, one readable change, video processed only on the device. I set the direction and interaction requirements and accepted each version. |
| **Action** | On-device hand tracking (MediaPipe); separated gestures that conflicted and removed hard-to-remember ones; mouse, touch and keyboard for every gesture; ran user testing. |
| **Result** | 5 testers (earlier version): first gesture within 10 seconds for all, average rating 4.6/5, all willing to share; later gesture changes are not retested. |

## 1. Users and pain points

**Who it is for:** anyone who wants to spend a few minutes playing with something beautiful. No design or coding skills needed.

**Problems to solve:**

- Most web art can only be watched, or clicked and scrolled, so it feels passive.
- Gesture experiences often need an app or special hardware.
- People worry that their camera feed will be sent somewhere.

**Approach:** play right in the browser; one action leads to one change you can understand; video is processed only on the device.

## 2. Design trade-offs

| Question | Choice | Why |
| --- | --- | --- |
| Where to run tracking | In the browser (MediaPipe), video only, no microphone | Privacy and no server cost; the price is that slower computers struggle |
| What one finger means | One index finger only plucks and aims; index plus middle finger draws circles to rotate | One finger doing two jobs made them clash |
| After rotation stops | The flower always returns to the stamen side | Stopping on the back looked bad, so some freedom was traded for a stable view |
| Number of gestures | Removed gesture linking on the globe, and the light tide and breathing pulse gestures on the jellyfish | More gestures are harder to remember and easier to trigger by mistake; the features stay on buttons and keys |
| No camera | Every gesture has a mouse, touch or keyboard equivalent | Permission should not block the experience |
| When it lags | Lower the resolution, then the frame rate if needed | Keeping up with your hand matters more than fine detail |

## 3. Screenshots and demo

### 01 · Liquid Couture

Two-finger circle to rotate · pluck the stamens with one finger · pinch and pull a petal · two empty pinches draw a silver ribbon · make a fist, then open to bloom · wave to scatter · two hands to zoom

![Liquid Couture](docs/media/couture.jpg)

### 02 · Gaia

Turn the globe with an open palm · draw an aurora with a fingertip · pinch to send an energy pulse · switch day and night · crystal rebirth · two hands to zoom

![Gaia](docs/media/gaia.jpg)

### 03 · Lumina

Pinch the bell to guide the swim · sweep the tentacles to play notes · pull a string · stir the water with an open palm · gather lights with a fingertip to feed it · hold a fist for the deep-sea night · two hands to zoom

![Lumina](docs/media/lumina.jpg)

**Demo video (1–2 minutes):** coming soon.

## 4. Results: testing with real people

**22 December 2026, 5 people, Safari.** They tested an earlier version. The gestures have been adjusted twice since and have not been retested.

| Item | Result |
| --- | --- |
| Getting started | 2 understood at once, 3 after reading the hints |
| First successful gesture | All 5 within 10 seconds |
| Camera permission | All 5 had no trouble |
| Wave to scatter | 3 succeeded first time, 2 needed 2–3 tries |
| False triggers | 1 person, once or twice |
| Smoothness | All 5 found it smooth |
| Easy to remember | 3 said yes, 2 needed the hints |
| Hand fatigue | 4 not tired, 1 a little tired |
| Language | Chinese was clear; some struggled with English |
| Rating (out of 5) | 4, 5, 5, 4, 5 (average 4.6) |
| Would share it | All 5 |

**In their words** (translated from Chinese):

> "Very playable, with lots of different gestures." (User 03)

> "Like a real little game. Your gestures change the animation directly. It feels premium." (User 05)

**Suggestions and status:**

| Suggestion | Status |
| --- | --- |
| Fewer gestures, easier to remember | 3 gestures removed since; not retested yet |
| Stronger 3D animation | Not done |
| Better on phones | Not done |
| More worlds | Not done |

## 5. What went wrong

### 1. The flower stopped with its back to you

- **Symptom:** after turning the flower, it often stopped facing away, hiding the stamens.
- **Cause:** this was intended at first: draw half a circle to stop at the back. In practice people rarely draw an exact circle, so a deliberate stop and an unfinished circle looked the same.
- **Fix:** first, the angle swept before rotation started was added back and the return range widened, but it still stopped at the back. Then the half-circle behaviour was removed: it always returns to the front.
- **Lesson:** an action people cannot perform precisely should not be used to tell two intentions apart.

### 2. One index finger both plucked and rotated

- **Symptom:** plucking the stamens turned the flower; drawing circles sounded the stamens.
- **Cause:** two features shared one gesture, so intent had to be guessed from the path.
- **Fix:** one finger only plucks and aims, two fingers draw circles. Later, only a lone index finger can pluck, so a passing palm does nothing.
- **Lesson:** giving different features clearly different hand shapes works better than tuning thresholds.

### 3. Waving to scatter took several tries

- **Symptom:** waving to scatter the petals often failed the first time.
- **Cause:** speed, distance and direction requirements were strict, to avoid firing when the hand moves back.
- **Fix:** speed, distance and lost-frame tolerance were loosened in several rounds. Too low a distance caused false triggers on the way back, so a minimum was kept.
- **Status:** not fully solved. In the 22 December test, 2 of 5 people still needed 2–3 tries.
- **Next step:** try on-screen feedback for wave direction and strength.

## What I did and what AI did

- **Me:** set the direction and experience goals, wrote the interaction requirements, tried each version and decided what to keep, change or remove, and ran the user tests.
- **AI (Codex, Antigravity, Claude and others):** wrote the code and automated tests, investigated problems, deployed, and drafted documents.

**Further reading:** [Short PRD and reflections](docs/PRD.md) (in Chinese)

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm ci
npm run dev
```

Tests: `node --test --test-force-exit tests/*.test.js` (all 89 pass).

Desktop Chrome is recommended for camera gestures; the 5-person test was done on Safari.

## Privacy and credits

- Video only, no microphone; video and hand coordinates are never uploaded.
- Cookie-free Umami records anonymous statistics (visits, camera setup results, gesture triggers and misses). You can turn it off in the menu.
- Third-party libraries and assets: [docs/ATTRIBUTIONS.md](docs/ATTRIBUTIONS.md). License: [LICENSE](LICENSE).
