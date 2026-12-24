Jugnu – Desk Buddy

A cute robot-face desk companion for Android. Jugnu reacts to your touch, runs your focus timer, keeps your tasks, tracks your health, plays focus sounds and holds letters to your future self.

Made by Aryan.

Vibe coded. This app was built through "vibe coding": I described what I wanted in plain words and an AI assistant (Claude) wrote the code, which I then tested, tweaked and shaped step by step. I do not have a coding background, so expect rough edges, and feel free to open an issue if you find a bug.

Features

• Buddy face with 20+ reactions, 6 characters (robot, cat, dog, panda, teddy, alien), each with its own face design and its own XP bar friend (gear, mouse, bone, bamboo, saucer, beating heart), and accessories (happy, love, star, cool, cry, shy, kiss, angry and more). Its eyes follow your finger, and it reacts to taps, petting, tickling, shaking and scrolling.
• Focus timer with automatic breaks and a calm, distraction-free focus screen (just Jugnu and the time, tap anywhere to return). Jugnu stays awake and cheers you on while you focus. Landscape mode shows a big clock. If you press Back while the timer runs, Jugnu gets angry first. Press Back twice to exit.
• Tasks with High / Medium / Low priority, optional deadline and optional time. Tap to edit, undo after delete.
• Calculator in its own tab: basic and scientific keys, history, tap the result to copy, keyboard support. Meant for learning and checking your own work, not for cheating.
• Health: water, sleep, habits (eye rest, stretch, posture), mood, weekly report, reminders.
• Beats: binaural beats, isochronic tones, rain, ocean and brown noise. Plays forever without a break. Use headphones for binaural.
• Rant burner: write what annoys you, burn it, it is gone.
• Time capsule: write a letter to your future self. It opens on the date you pick, with a notification.
• Progress: XP, level, streak, focus time, daily focus goal, daily challenge, 27 achievements.
• Home: one-screen overview of your day.
• Languages: Hinglish and English (switch any time in Me).
• Notifications (all optional): focus timer, time capsule, deadlines, task time, evening nudge, streak, morning plan, focus goal, overdue tasks and weekly review.
• Glass design: a see-through, blurred, liquid look (Deep, Light or Off in Me > Phone settings), with a sliding highlight in the navigation bar.
• Themes: Day, Night (full black) or Auto, colours, backup and restore, sound effects, vibration.
• Works fully offline. All data stays on your phone.

Download

Go to the Releases page and download the latest Jugnu-buddy-vX.Y.apk.

Install

1. Download the APK on your Android phone.
2. Open it. If asked, allow "Install from this source".
3. If Play Protect warns about an unknown app or asks to scan it, tap More details and then Install anyway (or Scan app once). The app is not on the Play Store and is signed by an individual developer, so Google shows this for every sideloaded app. The app itself has no ads, no trackers and needs only vibration, notifications, alarms and internet (for fonts).
4. New versions install over the old one and keep your data (same signing key).

Needs Android 7.0 or newer for the APK, or iOS 16.4 or newer for the iPhone web app. Works on phones and tablets, portrait and landscape.

iPhone and iPad (free, no Apple account)

Jugnu runs as a web app on iPhone. Upload the files of the Jugnu-iPhone-web folder (index.html, manifest.webmanifest, sw.js, jugnu-config.js, vapid.html and the four icon PNGs) to the root of this repository and turn on GitHub Pages (Settings > Pages > Deploy from a branch > main > / (root)). Your link will be https://<your-name>.github.io/<repo-name>/.

On the iPhone:

1. Open the link in Safari (not Chrome).
2. Tap the Share button, then Add to Home Screen, then Add.
3. Open Jugnu from the new icon. It runs full screen and works offline.

Reminders on iPhone, three ways:

1. While Jugnu is open they ring inside the app.
2. Without any server: Me > Notifications > Add reminders to Calendar, open the file and add it to a new calendar. Repeat every 1-2 days.
3. New in v4.2, optional: real push notifications that arrive when the app is closed, plus a Calendar feed that updates itself. This needs a free Cloudflare Worker that you set up once, see CLOUDFLARE_SETUP.md. Push works only for the Home Screen app on iOS 16.4+, may arrive up to about a minute late, and hides task names by default. This part is not tested on a real iPhone or a real Cloudflare account yet.

Android keeps full notifications through the APK.

See IPHONE_GUIDE.md for a simple step-by-step guide you can send to friends.

Use in any browser

The same web app also opens in any browser (Chrome, Edge, Firefox). Notifications there work like on iPhone (Calendar file and in-app).

Privacy

No account, no ads, no tracking. Everything is saved on your device. The only exception is the optional iPhone push server you set up yourself (CLOUDFLARE_SETUP.md): then reminder text and a random device ID go to your own free Cloudflare Worker. Task names are left out unless you switch them on, and one button deletes it all.

Notes

• Reminders and notifications are scheduled for about 2 days ahead. Open the app once in a while to refresh them.
• Do not share your signing keystore file. Keep it private and backed up. Without it you cannot publish updates that install over the old app.

About this project

Jugnu is a vibe-coded personal project: designed by me, written with the help of AI, and improved through real-phone testing and feedback.
