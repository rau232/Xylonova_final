# Xylonova Home and Journey Map

## Product intent

Create a welcoming, legible home screen and an explorable eight-session garden trail for a mobile learning game about plant transport. The visual world should feel warm, curious, and alive; the learning sequence should make the movement of water, minerals, and food through a plant understandable and memorable.

This is a design and implementation brief for the existing Expo/React Native app. Preserve its current session activities, progress, and artwork where possible; this specification adds the Home and Sessions hub experience around them rather than replacing them.

## Experience principles

- **Learning before spectacle:** the garden decorates and reinforces the science; it never obscures labels, feedback, or controls.
- **Clear next step:** the home CTA always resumes the most relevant available activity.
- **Progress is understandable:** every map node communicates its title, learning theme, status, and next action.
- **Friendly, not punitive:** locked missions explain the prerequisite; missed days do not erase earned progress.
- **Inclusive by default:** use readable text, large touch targets, accessible labels, reduced-motion support, and controls for sound and narration.

## Screen 1 — Home

### Layout

Use a full-bleed garden illustration with the focal plant in the center-to-lower half. Preserve the artwork's aspect ratio on web, phones, tablets, and landscape layouts: layer a subdued cover crop behind a centered contain-fit copy so the full illustration remains visible without stretching, with a matching garden-color backdrop. Add a top-to-bottom dark forest gradient behind the interface (strongest behind the header and CTA, lighter across the artwork) rather than applying a uniform dark tint. Artwork may include softly animated leaves, sunlight rays, and water glints; keep motion slow, decorative, and low contrast.

Respect device safe areas. On narrow screens, vertically stack the header, a short welcome/title, the primary CTA, and three compact navigation buttons. On tall screens, preserve generous breathing room around the central plant. Keep important controls inside a centered content column (maximum width about 520 dp) and avoid placing buttons over busy artwork.

### Component hierarchy

```text
HomeScreen
├── GardenBackdrop
│   ├── FullBleedIllustration
│   ├── ReadabilityGradient
│   └── AmbientGardenEffects (decorative, non-interactive)
├── HomeHeader
│   ├── ProfileChip (avatar, display name)
│   └── PointsPill (coin icon + points balance)
├── WelcomeCopy (Xylonova title + brief mission cue)
├── ContinueSessionButton (primary)
├── HomeNavigation
│   ├── SessionsButton
│   ├── HintBookButton
│   ├── HowToPlayButton
│   ├── SettingsButton
│   └── ExitButton
├── DailyRewardDialog (conditional)
└── ExitConfirmationDialog (conditional)
```

### Header and player status

- **Profile chip:** illustrated avatar and “Garden Guardian” as the initial display name. Keep it compact; profile customization can be a later feature.
- **Points:** show only the coin/points balance in the top status pill. Do not mix streak or XP counters into this display.
- Use a translucent dark-green surface with a subtle light border, not text directly on complex art.

### Main action and navigation

- The primary button is the largest control and has a tactile, layered appearance: warm lime/gold face, darker lower edge, soft shadow, rounded corners. Use a short press scale/offset animation and a clear pressed state; avoid a constant bounce that competes with reading.
- Button label is data-driven:
  - New player: **Start Session 1: The Mystery Plant**
  - Incomplete session: **Continue Session N: [title]**
  - All sessions complete: **Replay the Journey** (open the map; preserve saved progress)
- The button opens the saved activity checkpoint. Do not silently reset or skip a session.
- Place **Sessions**, **Hint Book**, **How to Play**, **Settings**, and **Exit** in a clearly separated secondary grid. Give every button a visible text label and a minimum 48 × 48 dp hit target.
- Settings opens a sheet or screen with independent BGM and SFX toggles, narration toggle and speed control, and theme preference. Persist preferences; toggling SFX must not disable voice narration.
- Exit opens: **“Save progress and return to the garden?”** Actions: **Stay here** and **Save & return**. Persist current activity before navigating to the welcome/home state. Do not forcibly close the native application.

### Daily reward

- Show a friendly claim dialog on the first home visit of a local calendar day only when a reward is available. Suggested copy: **“A new day in the garden!”** with a small, clearly stated reward and **Collect** action.
- Persist a claim date and streak state so reopening the app cannot grant a duplicate reward. A claimed reward must update the visible wallet once; if storage fails, report the error rather than showing a false success.
- A missed day may reset the consecutive-day streak, but must never remove points, badges, or completed sessions.
- Queue the reward dialog after progress and settings have loaded; do not cover a permission prompt or another blocking dialog.

### Points, Hint Book, and game mechanics

- Award **10 points** whenever a learner completes a session, including when replaying a completed session. Keep progression and saved activity state when replaying.
- Show the current coin/points balance on Home, the journey map, and every session activity/reward/checkpoint screen.
- The Hint Book is available from Home and session screens. Each saved topic hint costs **5 points**, is persisted, and remains available after spending.
- Hints should guide thinking with related concepts rather than repeat the exact answer. If the learner has fewer than 5 points, explain that a completed session can be replayed to earn 10 points; do not allow a negative balance.
- Provide a **How to Play** screen from Home and sessions explaining interaction types, retry behavior, session unlocks, scoring, and hints.

## Screen 2 — Sessions journey map

### Layout and visual treatment

- Use a vertically scrolling garden trail with eight large illustrated nodes connected by a winding vine, stream, or stepping-stone path. Alternate node alignment left and right while keeping every label in a predictable text area.
- Keep a compact, safe-area-aware top bar with **Back**, **Sessions**, a points balance, Hint Book, How to Play, and a small overall progress summary (for example “2 of 8 complete”). The header may remain pinned while the map scrolls.
- Use a light, high-contrast mist/cream panel behind node titles when the artwork is busy. Keep the path decorative; it must not be the only indication of order.
- On map entry, scroll to the current in-progress or next unlocked session. If the learner explicitly opens the map again during an activity, retain their prior map position when practical.
- A node tap opens a detail card/bottom sheet with session number, title, one-sentence learning goal, status, reward/score if earned, and a contextual action.

### Node component hierarchy

```text
SessionsScreen
├── MapHeader (back, title, progress)
├── SessionTrailScrollView
│   ├── TrailArtwork (path and ambient decoration)
│   ├── SessionNode × 8
│   │   ├── NodeIllustrationOrBadge
│   │   ├── StatusIndicator
│   │   ├── SessionLabel (number, title, short goal)
│   │   └── EarnedStarsAndScore (when available)
│   └── TrailEndMarker
└── SessionDetailSheet
    ├── LearningGoal
    ├── PrerequisiteOrReward
    └── ContextualAction
```

### Session sequence and curriculum alignment

| # | Map title | Learning focus | Suggested visual motif |
|---|---|---|---|
| 1 | **The Mystery Plant** | Identify root, stem, and leaf; describe their basic functions. | A partly hidden plant and three clue markers |
| 2 | **Root Rescue** | Explore root structures and how roots absorb water and minerals. | Root hairs, soil layers, droplets |
| 3 | **The Xylem Express** | Trace water and minerals from roots through the stem to leaves using xylem. | A bright upward water route |
| 4 | **The Leaf Factory** | Explore photosynthesis inputs, food production, and the role of leaves. | Sunlit leaf workshop |
| 5 | **Plant Traffic Control** | Connect roots, stem, and xylem into a coherent water/mineral transport route. | Branching route markers |
| 6 | **Sugar Delivery Service** | Explain how phloem moves food made in leaves to other plant parts. | Sugar parcels traveling to destinations |
| 7 | **Plant Emergency** | Diagnose transport symptoms, identify causes, and test appropriate solutions. | Plant health station and repair tools |
| 8 | **Save Xylonova!** | Integrate organs, xylem, and phloem; build and explain a complete transport map. | Restored final garden and complete plant map |

These display titles align the current in-app mission names with the curriculum chunks in the supplied eight-session document. Session 8 may use “Xylonova Masterclass” as an internal activity subtitle if useful, but the journey node should read **Save Xylonova!**.

Session 7's transport test should be a hands-on plant-diagram labeling activity rather than a one-tap pass. Learners choose a material, select a pathway label from the label bank, then place it on the matching highlighted location in the plant diagram. Trace water and minerals through **Roots → Xylem → Stem → Leaves**, and food through **Leaves → Phloem → Roots**. Show per-material step progress, immediate corrective feedback for a mismatched label or location, and a clear completion state only after every required route is arranged. Persist route progress so leaving and returning does not restart the test.

### Status system and behavior

Use more than color to distinguish states. Pair color with icon, label, and shape treatment.

- **Completed:** rich green node, checkmark, “Complete” label, and earned gold stars/score. The node remains tappable for review; replaying it must not award duplicate completion rewards.
- **In progress / active:** bright leaf-green or teal node with a restrained pulsing halo and current-stage indicator. Use **Continue** in its detail sheet.
- **Unlocked, not started:** saturated outlined node with a sprout/forward marker and **Start** action; do not animate it continuously.
- **Locked:** muted grayscale artwork, clear wooden padlock symbol, and **Locked** label. Tapping opens an explanatory sheet, not a dead end; for example, “Complete Session 1: The Mystery Plant to unlock Root Rescue.”
- Never use hover-only tooltips on mobile. Make the prerequisite available on tap and accessible to screen readers.

For the linear eight-session curriculum, session N is unlocked only after session N−1 is completed. Session 1 is unlocked from the start. Derive status from saved completion and unlock data; do not infer completion from a screen visit or a non-final activity checkpoint. If the current activity flow already controls unlocks, keep that source of truth and ensure map nodes reflect it.

## Visual system

| Token | Suggested value | Use |
|---|---|---|
| Deep forest | `#123D2A` | Dark overlays, high-contrast surfaces |
| Leaf green | `#247A43` | Primary structure, active trail |
| Bright sprout | `#A9D96C` | Primary CTA face and active accents |
| Warm gold | `#F4B942` | Rewards, stars, coin accents |
| Cream | `#FFF8E8` | Text panels and map surfaces |
| Bark | `#765033` | Wooden locks and path details |
| Ink | `#173425` | Text on light surfaces |
| Muted | `#8A9487` | Secondary labels; avoid for essential small text |

Use rounded, friendly display typography for headings and a highly legible sans serif for body and controls. Keep body copy short; use sentence case. Design for a baseline 360 dp-wide phone and adapt to larger screens without stretching controls across the full width. Support larger system text by allowing vertical scrolling and wrapping instead of clipping.

## Motion, sound, and accessibility

- Ambient effects are decorative and must have `pointerEvents="none"`; use a small number of slow, looping elements rather than many particle views. Pause or reduce them when the app is backgrounded and honor the system reduced-motion preference.
- Use short, interruptible transitions (roughly 150–250 ms) for presses and sheets. The active node pulse should be subtle and stop for reduced motion.
- Play the existing tap/UI click sound for deliberate actions, success chime for a newly unlocked session, and relaxing garden ambience only when BGM is enabled. Never start or restart a sound on every render. Respect mute settings and audio interruptions.
- Haptics are optional, brief, and reserved for meaningful actions (claim, completion, unlock); add only if a supported haptics dependency already exists or is separately approved.
- Ensure text/background contrast, visible focus/pressed states, VoiceOver/TalkBack labels, logical reading order, and sufficiently large touch targets. Pair icons with text labels. Do not announce every decorative animation.

## Existing-app integration notes

- The current project is Expo SDK 57 / React Native and already has session activities, session artwork under `assets/images/SESSION1` through `SESSION8`, audio assets, sound helpers, and AsyncStorage-backed `JourneyProgress`.
- Keep navigation integrated with the app's existing screen registry and navigation callbacks; avoid introducing a second router for these screens.
- Reuse `unlockedSession`, `completedSessions`, `currentStageIndices`, `stageProgress`, `coins`, `xp`, `badges`, and `achievements` as the existing sources of progress and rewards. The current model does not yet include a display name, level, daily claim date, streak, or settings preferences; add only the fields needed for implemented features, with safe migration defaults.
- Preserve existing session activity artwork and content. For a new full-screen garden background or map trail art, prefer reusing/compositing the supplied images before adding new dependencies or replacing the established art direction.
- Storage load/save failures should be surfaced through the app's established error UI or logging. Avoid success-shaped fallbacks that imply a reward or progress save succeeded when it did not.

## Acceptance criteria

1. Home shows the garden art, readable gradient, profile/status, one primary session CTA, and Sessions/Settings/Exit controls on a small phone without overlap.
2. The CTA resumes the correct checkpoint and its copy reflects new, in-progress, or completed journey state.
3. All eight map nodes appear in the curriculum order and their statuses stay consistent with persisted progress after relaunch.
4. Locked node taps explain the exact prerequisite; completed nodes show checkmarks and earned stars/score without duplicate rewards.
5. Settings independently control BGM, SFX, and narration options; preferences survive relaunch.
6. Daily rewards cannot be claimed more than once for the same local day; no reward is presented as granted before its state is saved.
7. Exit confirmation returns to the garden/home state without discarding the active checkpoint or force-closing the app.
8. Motion is decorative, lightweight, and reduced/disabled when requested. All controls remain usable with screen readers and touch.
9. Existing session flows, navigation, and saved progress continue to work.

## Copy/paste implementation prompt

```text
Act as a senior Expo/React Native engineer and mobile game UI designer. Implement the Xylonova Home screen and Sessions journey map described below in the existing app. Work in the current repository; first inspect the app entry, screen registry/navigation, progress storage, theme, audio helpers, and supplied artwork. The project is Expo SDK 57, React Native, and TypeScript/JavaScript. Keep the existing screen architecture and session activity flows—do not introduce a parallel router or replace working session content.

PRODUCT
Xylonova teaches plant transport through eight ordered missions:
1 The Mystery Plant — root, stem, leaf and their basic functions
2 Root Rescue — root structures and absorption of water/minerals
3 The Xylem Express — xylem moves water/minerals from roots through stem to leaves
4 The Leaf Factory — photosynthesis inputs and food production
5 Plant Traffic Control — integrate root/stem/xylem in water/mineral transport
6 Sugar Delivery Service — phloem moves leaf-made food to plant parts
7 Plant Emergency — diagnose symptoms/causes and test solutions
8 Save Xylonova! — construct and explain an integrated plant transport map

HOME
Build a full-screen illustrated garden backdrop (reuse supplied assets when appropriate) with a dark forest readability gradient. Add only lightweight, decorative floating-leaf/sun-ray/water-glint motion; keep it behind UI, pause when inactive, and honor reduced motion. Provide a safe-area-aware header with an avatar/profile chip (“Garden Guardian” default) and a coin/points-only balance pill. Show one dominant tactile primary CTA whose label/action reflect saved state: Start Session 1, Continue current session/checkpoint, or open the map to replay after completion without resetting progress. Add labeled Sessions, Hint Book, How to Play, Settings, and Exit controls with at least 48 dp hit targets. Settings must independently persist BGM, SFX, narration, narration speed, and theme preferences. Exit opens “Save progress and return to the garden?” and saves before returning; do not terminate the app.

SESSIONS MAP
Create a vertical scrolling garden path with eight numbered, titled, illustrated nodes in the exact order above. Keep labels legible, alternate node alignment without obscuring order, and scroll to the active/next unlocked session on first entry. Node states must be derived from persisted progress:
- completed: rich color, checkmark, Complete label, earned stars/score; review allowed, no duplicate reward
- active/in progress: bright accent and restrained pulse (disabled for reduced motion), Continue action
- unlocked/not started: clear Start action
- locked: grayscale + wooden lock + Locked label; on tap show exact prerequisite, never hover-only
Tap on an unlocked node opens a detail sheet with the goal and contextual Start/Continue/Review action. Session N unlocks after N−1 completes; Session 1 starts unlocked. Preserve the existing progression source of truth.

POINTS, HINTS, MECHANICS, DAILY REWARD, AND AUDIO
Award 10 coin-points per completed session and allow replaying completed sessions for more without resetting progress. Add a persistent Hint Book where a learner can spend 5 points to save non-answer-revealing topic hints. At zero balance, offer a route to replay a completed session. Add a How to Play screen explaining mission interaction, retrying, points, and hints. Keep only the coin/points counter in the top status area. Queue a friendly once-per-local-day reward dialog only after saved state loads. Persist the claim date/streak and apply a reward once; never announce a successful claim before persistence succeeds. Missed days never remove earned progress or currency. Reuse existing audio helpers/assets: tap feedback, success on actual unlock/completion, optional relaxing BGM, independent BGM/SFX toggles. Do not trigger audio during render or repeatedly on state updates. Haptics are optional only if the project already supports them.

VISUAL DIRECTION
Botanical, warm, playful, high-quality game UI. Suggested colors: forest #123D2A, leaf #247A43, sprout #A9D96C, gold #F4B942, cream #FFF8E8, bark #765033, ink #173425. Use friendly rounded headings, readable sans-serif body text, layered CTA depth, soft shadows, restrained texture, and clear states. Design for a 360 dp-wide device first; adapt to tall/wide screens, safe areas, large text, and scrolling. Keep touch targets >=48 dp, accessible labels and reading order, contrast, focus/pressed feedback, and redundant non-color status cues.

IMPLEMENTATION CONSTRAINTS
- Inspect existing patterns and assets before editing; reuse the current screen registry/navigation and AsyncStorage-backed JourneyProgress.
- Keep session activity content and existing saved data compatible. Reuse current fields (unlockedSession, completedSessions, currentStageIndices, stageProgress, coins, badges, achievements); add minimal typed fields for saved hints and settings/daily claims, with migration defaults.
- Use installed Expo-compatible APIs and packages; do not add dependencies unless necessary.
- Surface storage/audio failures through existing error handling; never silently report a successful save/reward when it failed.
- Keep animation performant and decorative, and ensure the UI works without audio or motion.
- Add/update targeted tests if the repo has a test setup. Run the existing lint and typecheck commands and fix regressions. Report files changed, behavior implemented, and verification results.

ACCEPTANCE
Verify the home layout at small-phone size, correct CTA for new/in-progress/completed states, all eight nodes in correct order, 10-point completion rewards and replay behavior, 5-point hint purchases and persistence, Hint Book and How to Play navigation, prerequisite/status behavior, persistence across relaunch, once-daily reward semantics, separate audio preferences, safe exit, reduced-motion/accessibility behavior, and no regression to existing session progression.
```
