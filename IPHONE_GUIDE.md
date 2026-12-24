# Jugnu on iPhone: complete guide (Hinglish)

Jugnu iPhone par ek **web app** ki tarah chalta hai. Free hai, App Store nahi chahiye, computer nahi chahiye. Do hisse hain:

- **Part A:** tu ek baar apna link banata hai (GitHub par). 10 minute.
- **Part B:** iPhone wale dost us link se app lagate hain. 1 minute.

---

## Part A: Link banana (tu karega, sirf ek baar)

Link kuch aisa hoga: `https://TERA-GITHUB-NAAM.github.io/REPO-NAAM/`
Jaise tera GitHub naam `aryan123` hai aur repo ka naam `jugnu` hai, to link hoga `https://aryan123.github.io/jugnu/`

**Step 1. Files taiyar karo**
Maine `Jugnu-iPhone-web-v4.1.zip` di hai. Use phone ya computer me **extract** (unzip) karo. Andar 7 files nikalengi:
`index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`

**Step 2. GitHub repo me upload karo**
1. GitHub.com par apni repo kholo (jisme APK ki releases hain).
2. Upar **Add file** > **Upload files** dabao.
3. Saari 7 files ek saath select karke daalo. Folder nahi, sirf files.
4. Neeche **Commit changes** dabao.
(Purani `index.html` replace ho jayegi, ye theek hai.)

**Step 3. GitHub Pages on karo**
1. Repo me upar **Settings** dabao.
2. Left menu me **Pages** dabao.
3. **Source** me "Deploy from a branch" chuno.
4. **Branch** me `main` aur folder `/ (root)` chuno, phir **Save**.
5. 1-2 minute ruko. Page refresh karo. Upar hara box aayega: "Your site is live at ...". **Wahi tera link hai.**

Zaroori: repo **Public** honi chahiye (free GitHub account me Pages ke liye). Settings > General me sabse neeche check kar sakta hai.

**Step 4. Link khud check karo**
Link phone ke browser me kholo. Jugnu khulna chahiye. Agar "404" aaye to 2-3 minute ruko aur dobara try karo.

---

## Part B: iPhone par lagana (dost karenge)

Zaroori: iPhone me **iOS 16.4 ya naya** ho. Check: Settings > General > About > iOS Version.

1. iPhone me **Safari** kholo. (Chrome me ye nahi hota, Safari hi chahiye.)
2. Tera bheja hua **link** Safari me kholo.
3. Neeche beech me **Share** button dabao (dabba jisme se tir upar jaata hai).
4. Menu ko upar swipe karke **Add to Home Screen** dhundho aur dabao.
5. Upar-right me **Add** dabao.
6. Home screen par **Jugnu** ka icon aa gaya. Use kholo, ab ye pure screen me alag app ki tarah chalega. Internet na ho tab bhi.

Pehli baar Jugnu me apna naam daalo, buddy chuno, bas.

**Dost ko ye message bhej do (copy karo):**

> Jugnu app iPhone me lagane ke liye:
> 1. Ye link **Safari** me kholo: (yahan apna link daalo)
> 2. Neeche **Share** dabao, phir **Add to Home Screen**, phir **Add**.
> 3. Home screen par Jugnu ka icon aayega. Wahi se kholna.

---

## iPhone par reminders

Apple free apps ko band hone par notification nahi bhejne deta. Isliye Jugnu reminders ko **Calendar ke alarm** me badal deta hai:

1. Jugnu me **Mera > Notifications** kholo. Jo reminders chahiye on karo.
2. **Calendar me reminders daalo** dabao.
3. Jo menu aaye usme **Calendar** chuno (ya file ko kholkar "Add All" dabao).
4. Naya alag calendar chun lo, taaki baad me hatana aasan ho.
5. Ab reminders Calendar ke alarm ki tarah bajenge, Jugnu band ho tab bhi.

Ye agle 2 din ke liye hote hain. 1-2 din me ek baar dobara button dabana. Jugnu khula ho to reminder app ke andar bhi bajta hai.
Focus timer khatam hone ki awaaz sirf Android app me app band hone par aati hai. iPhone par app khula rakhna padega.

---

## Bina iPhone ke test kaise kare

1. **Android phone par:** wahi link Chrome me kholo. App bilkul wahi chalega (same files). Chrome menu > "Add to Home screen" se install bhi kar sakta hai. Bas iPhone wala "Share" tip card Android par nahi dikhega.
2. **Computer par:** Chrome me link kholo, `F12` dabao, upar mobile icon (Toggle device toolbar) dabao aur "iPhone 14" chuno. Layout dekh sakta hai.
3. **Asli iPhone jaisa:** kisi dost ka iPhone 5 minute ke liye lo. Ya BrowserStack / LambdaTest jaisi site ka free trial (asli iPhone browser me dikhata hai).
Android par jo chalta hai wo iPhone par bhi ~95% waisa hi chalega, par Safari me kuch cheezein (sound, Calendar file) alag ho sakti hain. Isliye ek baar asli iPhone par zarur dekh lena.

---

## Agar kuch na chale

- **Add to Home Screen nahi dikh raha:** Safari me ho? (Chrome ya Instagram browser me nahi aata.) Share menu ko upar scroll karo.
- **Sound nahi aa raha:** silent switch (side wala) dekho aur volume badhao.
- **Purana version dikh raha hai:** app band karke dobara kholo, 1-2 baar. Ya Safari me link kholkar refresh karo.
- **Data bachana ho:** Mera > Backup se copy karke kahin rakh lo. Phone badalne par wahin paste karo.
