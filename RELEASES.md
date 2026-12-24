# Release notes (copy one block into each GitHub Release)

Tip: for every release, tag = `v2.0`, title = `Jugnu v2.0 – ...`, attach the matching `Jugnu-buddy-v2.0.apk`. Mark the newest one as "Latest".

---
## v4.1 – Cleaner logo, calculator delete fix, clearer iPhone guide (versionCode 34)
- Logo redrawn: bigger gap between the eyes and a clean single-curve smile, so nothing merges, also at small sizes.
- Calculator: the delete key now removes one character at a time (also right after pressing =). AC still clears everything.
- New step-by-step iPhone guide (IPHONE_GUIDE.md) with how to get the link, how to install, and how to test without an iPhone.

---
## v4.0 – iPhone support, new logo (versionCode 33)
- **iPhone and iPad:** Jugnu now also works on iPhone, free, as a web app. Open the link in Safari, tap Share > Add to Home Screen, and it opens full screen like a normal app, works offline and keeps your data on the phone. No Apple developer account, no computer and no cable needed.
- **iPhone reminders:** Apple does not let free web apps ring while closed, so Jugnu can put all its reminders into the Calendar app (Me > Notifications > "Add reminders to Calendar"). Calendar alarms ring even when Jugnu is closed. While Jugnu is open, reminders also ring inside the app.
- A short "use it like an app" tip appears on Home when Jugnu is opened in iPhone Safari and can be dismissed.
- iPhone fixes: no zoom when tapping text fields, sound plays even with the silent switch on (where supported), no rubber-band bounce.
- **New logo:** a night-sky tile with the coral robot face and a glowing firefly light on the antenna. Used for the Android app icon, the notification picture, the iPhone Home Screen icon and the web app.
- Android app and all its notifications work exactly as before.

---
## v3.9 – More XP bar friends (versionCode 32)
- Robot's XP bar now ends with a slowly turning gear with a green light. The bar is drawn as clean segments.
- Billi's mouse has more detail: pink ears, eye, nose, whiskers, tail and little feet.
- Alien's saucer has more detail: a glass dome with a little alien inside, blinking-colour lights and legs.
- Teddy's heart beats like a heartbeat, and its XP bar is now a row of dots like Billi's.
- The turning and beating stop when "reduce motion" is on, and the friends are hidden in the calm focus screen.

---
## v3.8 – XP bar friends (versionCode 31)
- Every XP bar now ends with a small friend that moves along as you level up and wobbles gently: a mouse for Billi, a bone for Kutta, a bamboo stick for Panda and a flying saucer for Alien. Teddy keeps its heart.
- Billi's bar is now a clean row of paw-dots. Panda's bar is segmented as before, drawn without a mask so the bamboo can sit on top.
- The wobble stops when "reduce motion" is on and hides in the calm focus screen.
- Tab switching was checked again on a slowed-down CPU and is faster than 3.6, and a 6000-tap stress test finished with no errors.

---
## v3.7 – Richer teddy face (versionCode 30)
- Teddy now has a cream muzzle with a soft outline, a heart-shaped nose with a stitch line, fur curls on the forehead, a small heart patch, inner ears and a heart tag on the XP bar. The dashed stitch frame is very faint so nothing looks merged.
- Everything else from 3.6 stays the same.

---
## v3.6 – Teddy fix, panda restored, bigger antenna (versionCode 29)
- Teddy face: the dashed border, dashed XP bar and dashed nose line no longer run into each other. The XP bar is now one soft rounded line.
- Panda is back to the earlier look (segmented XP bar and bamboo), as it was in 3.4.
- Robot antenna is a little bigger in portrait, compact and landscape, and still stays inside the screen. Tested with the party hat and the crown as well.

---
## v3.5 – Smoother navigation, glow fixes (versionCode 28)
- Navigation bar has a liquid sliding highlight: the selected button glides from one tab to the next. The layout change is instant and only opacity and position animate, so taps feel quicker.
- Progress and Home draw their heavy parts one frame after the tap, so the tap answers at once.
- Glow is no longer cut at the edges: the focus ring, the Sehat sub tabs (Paani, Mood, Aur) and the selected tab in the bar.
- Billi XP bar dots fixed. Robot scan line has softer edges.

---
## v3.4 – New faces for every character, more reminders, more liquid glass (versionCode 27)
- Robot: the corner arrows on the screen are gone. Scan lines, segmented mouth and scanner sweep stay.
- Billi, Kutta, Panda, Teddy and Alien each have their own face design, name badge icon, font and XP bar style (paw prints and whiskers, bones and a gold tag, bamboo, stitching, star field and an orbit ring). Body outlines are unchanged.
- New reminders in Mera > Notifications: at the time you set on a task, a morning plan at 8:30, focus goal check at 9 pm, overdue tasks at 10 am and a weekly review on Sunday 7 pm. The task-time one is on by default, the others are off.
- Tasks can now have an optional time ("Samay") next to the deadline.
- Glass is more see-through and more liquid: brighter edge light, soft highlight from the top-left, drop-like selected buttons and a squeeze effect on press.
- Calculator: tap the result to copy it, and it works with a keyboard.
- English translation added for all new texts.

---
## v3.3 – Robot machine face, finer UI, smoother screens (versionCode 26)
- Robot face now looks like a real machine: LED-style segmented mouth and brows, fine scan lines, HUD corner marks and a slow scanner sweep across the screen. Body outline is unchanged and every reaction still works.
- Each section title has a small icon badge, settings groups have icons, cards have a soft top sheen, progress bars and the focus ring have a gentle glow, and empty lists look friendlier.
- Smoother: Progress and Home no longer force the page to re-layout for every card, and the achievements grid is only rebuilt when something actually changed.

---
## v3.2 – Smaller antenna, smoother navigation, clearer glass (versionCode 25)
- Robot antenna is smaller and now sizes itself to the space above the buddy, so it no longer gets cut off in landscape (or on tablets and in compact mode).
- Bottom bar / side rail is smoother: no edge fade or snapping while scrolling, and the selected tab scrolls into view once, calmly.
- Glass is more transparent across the panel, cards, bar, toast and setup screen. Light and Off options are still in Mera > Phone settings.
- Motion is more fluid: quicker spring-style fade when switching tabs, a small pop on the selected tab icon, and a short staggered rise for the first cards.

---
## v3.1 – Glass look, separate Calculator tab, faster app (versionCode 24)
- Calculator now has its own tab in the bottom bar, right after Tasks.
- New frosted-glass look (like iOS, ColorOS and HyperOS) in plain neutral white/grey, with no extra colours. Panel, cards, buttons and setup screen are see-through and blurred, with a bright glass edge.
- The bottom bar is a floating glass pill. Page content scrolls underneath it and blurs behind it.
- Settings (Mera > Phone settings) has a Glass design option: Off, Light or Deep. Light is a gentler blur for slower phones.
- Falls back to a more solid fill on phones without blur support or when "reduce transparency" is on.
- Faster: the app opens sooner (shorter intro), tabs switch with a quick fade instead of a slow stagger, saving to storage is batched and flushed when you leave the app, and background updates stop while the app is hidden.

---
## v3.0 – Maths calculator, new robot look (versionCode 21)
- New maths calculator inside the Tasks tab (Tasks | Calculator). Basic keys, percent, brackets, and a "More" pad with sin, cos, tan, log, ln, root, powers, factorial and mod. Deg/Rad switch and a history you can tap to reuse.
- A fair-use note sits on the calculator: use it to learn and to check your own answers, not to cheat in exams, tests or homework, or to deceive anyone.
- Robot now has a zigzag antenna with a glowing green dot, a monospace screen font and a segmented XP bar, on top of the status light, screws and bolted cups.
- Focus timer text is resized so it no longer touches the ring, in portrait and landscape.
- English translation added for all calculator texts.

---
## v2.9 – Effort-only XP, lighter fire (versionCode 20)
- XP now comes only from real effort: focus sessions, tasks, health goals, daily goal and challenge. Touching the buddy, burning a rant or sealing a capsule no longer gives XP.
- Robot keeps the same body outline as every other character. It now stands out with small details: a blinking status light, corner screws, a thin screen rim and bolted headphone cups.
- The rant burner fire is lighter and matches the app style: a soft glowing burn line with a few sparks instead of big flames.
- Health tab description simplified.

## v2.8 – No zoom, cleaner details (versionCode 19)
- Zoom is fully blocked (pinch, double tap and system text zoom).
- Setup screen after a reset now shows the logo and fits properly in landscape.
- Selected buttons in Sehat, Heart and More no longer look cut at the edges.
- Calm focus screen comes back after about 4 seconds of leaving the phone alone.
- Robot redesigned: squarer body, a blinking status light and tidy side panels. No more lines on its face. With headphones it wears bolted robot cups.
- Pressing the Home button during a running timer makes Jugnu angry: a notification and the "don't close me" line when you return.
- Removed the "next week goal" from the weekly review to keep it simple.
- Smoother app: fewer background updates, steadier scrolling, softer cards and input focus glow.

## v2.7 – Lighter, more motivating (versionCode 18)
- Health is lighter: only Water and Mood on the front, Sleep, Habits and the weekly report are under "More".
- Rant burner and Letter to tomorrow's me are now one section called "Heart" (more space in the navigation bar).
- New weekly review in Progress: focus this week, best day, one good thing and a small goal for next week (Sundays are highlighted).
- After a focus session you can write one line about what you did. All sessions are saved in a "Focus history" list.
- Tasks have a play button: start a focus session for that task. The timer shows the task name and you can mark it done afterwards.
- Streak freeze: you can miss one day per week without breaking your streak.
- Beats fade out smoothly when you leave the app (no more cut or click). Beat loops are rendered in higher quality in the background. All app sounds are softer and richer.
- Robot now looks different from Simple even with hats and headphones (side panels, screws, vents).
- Calm focus screen returns after about 8 seconds of leaving the phone alone.

## v2.6 – Better effects (versionCode 17)
- Full reset now brings back the setup screen.
- Jugnu no longer falls asleep during the day (only at night, 10 pm to 6 am).
- New fire in the rant burner: real flame tongues, glowing embers, smoke, scorched paper edge and a warm glow on the screen.
- All effects redrawn as particles: confetti cannons, floating glowing hearts, sparkles, tear drops, shock ring and angry steam.

## v2.5 – Smoother everything (versionCode 16)
- Dizzy effect now fades out smoothly like the other effects.
- New app launch screen: logo and name fade in, Jugnu blinks, then the app fades in smoothly.
- Eye tracking is smoother, also while dragging on the navigation bar or scrolling.
- Steadier touch behaviour (no accidental zoom or bounce).

## v2.4 – Accessory fixes (versionCode 15)
- Headphone no longer draws a line across Jugnu's face.
- Hat, crown, bow and headphone now sit in their own spot for every character, so nothing overlaps ears or antennae.
- Setup screen: Jugnu no longer falls asleep or wakes up behind it.
- Calm focus screen comes back by itself when you leave the phone alone for about 20 seconds while a focus timer runs.

## v2.3 – Calm focus screen (versionCode 14)
- New calm focus screen: when a focus session starts, only Jugnu and the time stay on screen. Tap anywhere to go back. Can be turned off in Me.
- Jugnu stays awake during focus and says motivating lines (halfway, last 5 minutes, last minute).
- Reverse landscape: the side navigation now reaches the screen edge (no gap next to the camera notch).
- Dizzy effect uses softer colours.
- Size button icon now changes between "smaller" and "bigger".
- Progress cards have equal spacing.
- README now mentions that the app is vibe coded.

## v2.2 – Smoother beats, better tracking (versionCode 13)
- Eyes follow the finger more accurately.
- Binaural beats engine made lighter (pre-rendered loops) for fewer glitches.
- One consistent smooth animation style across the app.
- Landscape start glitch fixed (no half-and-half colours) and reverse landscape is full screen.
- New headphone accessory design, bow position fixed.

## v2.1 – Smooth beats, characters, goals
- Beats no longer cut or glitch: they now run on their own large-buffer audio engine, and the rain is pre-rendered.
- Speech bubble stays on screen long enough to read (time grows with text length). Jokes and tips stay longer.
- 6 characters: Robot, Cat, Dog, Panda, Teddy, Alien. Each works with every reaction and has its own lines.
- Accessories: Glasses, Headphones, Party hat, Crown, Bow.
- Daily focus goal (30 / 60 / 90 / 120 min) with bonus XP.
- Daily challenge (changes every day) with bonus XP. Shown on Home and Progress.
- 13 new achievements (27 total): Early Bird, Deep Work, Marathon, Task Shower, Century, Focus Legend, King of the Month, Level 10, Goal Getter, Challenger, Water Lover, Habit Master, Old Memories.

---
## v2.0 – English, new faces, better sound
- Language option: Hinglish or English (Me > Language). Also asked on first start.
- 11 new face reactions: star, cool, cry, think, smirk, laugh, nervous, yum, heart-eyes, shy, kiss. Existing faces got eye shine.
- Beats rebuilt for high quality: exact binaural tones, smooth isochronic pulses, warm pad, reverb, soft limiter. Rain with drops, Ocean and Brown Noise added.
- UI polish: page and card animations, press feedback, glass shine on the screen, breathing buddy, splash screen.
- First-run setup (language + name).
- Undo after deleting tasks, tap a task to edit it.
- Auto break after a focus session (5 min, every 4th is 15 min). New "Long break 15" chip.
- Keep screen on during focus (if the phone supports it). Vibration on/off.
- Backup and restore (Me > Backup).
- Removed duplicate stats from Me.

## v1.9 – Home, capsule history, priorities
- New Home tab: greeting, live clock, today's progress, tasks, focus, health, level.
- Task priority (High / Medium / Low) and optional deadline.
- Capsule: notification when a letter is ready, and history of opened letters.
- Navigation scrolls and shows about 5 tabs at a time.
- Many new face interactions and 100+ new dialogues. Jokes, shayari, tips and facts on tapping the speech bubble.
- More notifications: deadlines, streak about to break. Test items removed.

## v1.8 – Progress
- New Progress tab: XP, level bar, streak, total focus time, tasks done, 14 achievements.
- Updates automatically after tasks and focus sessions.
- Faster tab switching in landscape.

## v1.7 – Full dark theme, red anger, Health rebuild
- Full black theme named "Raat".
- Whole screen turns red smoothly when the buddy is angry.
- Text can no longer be selected or copied. No blue tap flash.
- Landscape spacing fixed.
- Health rebuilt: Today, Water, Sleep, Habits, Mood, reminders and a weekly report.

## v1.6 – Notch and navigation
- Fixed the camera cutout and full screen look.
- Landscape top and bottom spacing made equal.
- Selected tab slides open to show its full name.
- Binaural beats made cleaner.
- Added a full black dark theme.

## v1.5 – Beats and new navigation
- New Beats tab (binaural, isochronic, noise) that loops forever.
- Chai removed.
- New navigation bar: bottom in portrait, right side in landscape.
- True full screen.

## v1.4 – Sound and fixes
- Sound effects on buttons and reactions (can be turned off).
- Timer text now fits inside the ring in landscape.
- Back button: first press makes the buddy angry, second press exits.
- Fixes for the Play Protect warning and the black bar in full screen.

## v1.3 – Landscape and logo
- Landscape mode with a big clock, works on phones and tablets.
- No status bar. App logo added. "made by Aryan" in every section.
- Back button asks twice while a timer runs.

## v1.2 – Box shape, eye tracking
- Only the box shape remains.
- Eyes follow your finger all the time, even while scrolling.
- More reactions. One APK for all phones from Android 7.

## v1.1 – Layout and theme fixes
- Big face always visible while the panel below scrolls.
- Dialogue now resets together with the reaction.
- Auto theme follows the phone's dark mode.
- Notifications for timer and tasks.
- Small reset button with confirmation.

## v1.0 – First version
- Desk buddy face, focus timer, tasks, simple health tracker, rant burner and time capsule. Hinglish interface.
