# Self-hosting the iPhone push server (optional)

The Android app needs no server. The iPhone web app works without one too (reminders while the app is open, plus a Calendar file). A server is only needed for **push notifications when the app is closed** and for the **auto-updating Calendar feed**.

If you host your own copy of Jugnu, you can run the small Cloudflare Worker in `worker/worker.js` on the free Cloudflare plan. Notes before you start:

- It is optional. Leave `jugnu-config.js` empty (`window.JUGNU_CFG={push:"",vapid:""};`) and the app behaves like a plain offline web app. The push box is then hidden.
- You become responsible for the server. Reminder text and a random device ID pass through **your** Cloudflare account. Task names are not sent unless the user switches that on. Tell your users. Each user can wipe their data with "Remove my data from the server".
- Push works only for the app installed to the Home Screen on iOS 16.4+, can arrive about a minute late, and has not been tested on a real iPhone or a real Cloudflare account by the author. Treat it as experimental.
- The Origin check stops other websites from using your server, but it cannot stop a script that fakes the header. Keep `MAX_DEVICES` low (for example 50) to cap abuse.

## Steps

1. **Keys.** Open `vapid.html` on your hosted site and tap "Nayi keys banao". Keep the private key secret. Never commit it.
2. **Cloudflare account** (free): https://dash.cloudflare.com/sign-up
3. **D1 database:** Storage and Databases > D1 > Create database, for example `jugnu-db`. Tables are created by the Worker.
4. **Worker:** Workers and Pages > Create > Worker, name it `jugnu-push`, Deploy, then Edit code, replace everything with `worker/worker.js`, Deploy. Opening the Worker address should print "Jugnu push server is running."
5. **Settings of the Worker:**
   - Bindings > add D1 database, variable name `DB`, pick your database.
   - Variables and Secrets: `VAPID_PRIVATE` (secret, the private key), `VAPID_PUBLIC` (the public key), `VAPID_SUBJECT` (`mailto:you@example.com`), `ALLOWED_ORIGIN` (your site origin only, such as `https://yourname.github.io`, no path and no trailing slash), optional `MAX_DEVICES`.
   - Trigger Events > Cron Triggers > add `* * * * *`.
   Deploy after changing variables.
6. **Config.** Edit `jugnu-config.js` of your site:
   `window.JUGNU_CFG={push:"https://jugnu-push.YOURNAME.workers.dev",vapid:"YOUR-PUBLIC-KEY"};`
   Commit it. Only the public key goes here.
7. On an iPhone: install to Home Screen, open from the icon, Me > Notifications > turn on notifications, then send a test notification.

To remove everything, delete the Worker and the database in Cloudflare and empty `jugnu-config.js`.
