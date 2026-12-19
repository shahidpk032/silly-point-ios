# SILLY POINT: APP BUILD SPEC (PHASE 1)

Build an installable Android app (and, on a Mac, an iPhone app) from this bundle.
The app itself is finished and tested in the browser. The job here is wrapping and building. Do not rewrite the app.

**Phase 1 (this job):** native shell only. The sign-in screen is in the app, but nothing is connected yet: both sign-in buttons open a test profile kept on the phone. No Firebase, no back end, no accounts on any server.

**Phase 2 (later, only when the owner asks):** connect Google and Apple sign-in. Outline at the end of this file. Do not start it now.

## What is in the bundle

| Path | Purpose |
|---|---|
| `www/index.html` | The complete app: HTML + CSS + JS in one file, about 400 KB. Sign-in screen, matches, ball-by-ball scoring, banter, sticker tray, tables, sponsors wall, league hub. Version 0.4.0 carries the owner's new look (cream page, deep-green boards, lime buttons). The headline font and the two pictures (batter, trophy) are stored inside this file, so they also show with no network. |
| `www/licenses/Anton-OFL.txt` | Licence of the embedded headline font (Anton, SIL Open Font License 1.1). Ship it with the app. |
| `capacitor.config.json` | appId `com.sillypoint.app`, appName `Silly Point`, webDir `www`, safe-area handling. |
| `package.json` | Name and helper scripts. Dependencies are added by the commands below. |
| `assets/` | `icon-only.png`, `icon-foreground.png`, `icon-background.png`, `splash.png`, `splash-dark.png` for `@capacitor/assets`. |
| `OWNER_SETUP.md` | Decisions and accounts only the owner can supply. Nothing in it blocks Phase 1. |

The app name, package id and icon are working placeholders. The package id cannot be changed after the first store upload, so confirm it with the owner before any upload to Play Console or App Store Connect. A debug build for testing can use the placeholder.

## How the web code talks to native code

No bundler, no framework, no Firebase JS SDK. `www/index.html` reads plugins straight from the Capacitor bridge, `window.Capacitor.Plugins`:

- `App` (Phase 1): `addListener('backButton', ...)` and `exitApp()`.
- `FirebaseAuthentication` (Phase 2 only): `signInWithGoogle()`, `signInWithApple()`, `getCurrentUser()`, `signOut()`, `deleteUser()`.

All sign-in code is in one place in the script, the block that starts `var AUTH={`. If the `FirebaseAuthentication` plugin is missing, the app runs with test profiles and shows a dashed note on the sign-in screen saying sign-in is not connected. That is the correct Phase 1 behaviour.

## Requirements

- Node.js 22 or newer (current Capacitor needs it).
- Android Studio with the Android SDK and its bundled JDK.
- An Android phone or emulator.
- iPhone build only: a Mac with current Xcode. It cannot be built on Windows.

## Steps: Android

```bat
cd SillyPoint_App

:: 1. Capacitor. Let npm pick the current versions.
npm install @capacitor/core @capacitor/android @capacitor/app
npm install -D @capacitor/cli @capacitor/assets

:: 2. Create the Android project
npx cap add android
```

3. `android/app/src/main/AndroidManifest.xml`: on the main `<activity>` add `android:screenOrientation="portrait"`.

4. Icons, splash, sync:
   ```bat
   npx @capacitor/assets generate --android
   npx cap sync android
   ```

5. Build:
   ```bat
   cd android
   gradlew assembleDebug
   :: -> android\app\build\outputs\apk\debug\app-debug.apk
   ```
   versionCode 2, versionName 0.4.0.

Do not add any other plugin, permission, analytics or ad SDK. The Capacitor template's INTERNET permission is enough (the app loads one web font for body text and opens sponsor links; the headline font is inside the page).

## Steps: iPhone (on a Mac)

```sh
npm install @capacitor/ios
npx cap add ios
npx @capacitor/assets generate --ios
npx cap sync ios
npx cap open ios
```

In Xcode: lock the app to Portrait (Deployment Info), pick a signing team, run on a device. A free Apple account can run it on the owner's own iPhone for testing. Distribution (TestFlight, App Store) needs the paid Apple Developer Program, see `OWNER_SETUP.md`.

## Safe areas (already handled, just verify)

The page in `www/` has `viewport-fit=cover` and pads its header, tab bar, sheets and toasts with
`var(--safe-area-inset-*, env(safe-area-inset-*, 0px))`. `capacitor.config.json` sets `SystemBars.insetsHandling` to `css` so Android supplies those variables, and `style` to `LIGHT` (dark status-bar icons, because the app header is cream). `backgroundColor` is the page cream `#F8EED8`. If the Capacitor version in use handles this differently, keep the result the same: nothing under the status bar, camera cut-out or gesture bar, and no white or black bands added around the app.

The bottom tab bar is deep green and its colour runs down behind the Android navigation bar. Check that the gesture handle or the three buttons can be seen on that green. If they cannot, give the navigation bar light icons with whatever the installed SystemBars version offers, and keep the status-bar icons dark.

## Acceptance tests, Phase 1 (on a real phone)

1. App opens in portrait on the sign-in screen: ball logo and the "SillyPoint" wordmark at the top, the tilted headline "OFFICIAL SCORES. SILLY OPINIONS." over the batter picture, two buttons, a dashed note saying sign-in is not connected. Repeat once in aeroplane mode: the headline keeps its heavy condensed italic face and the picture still shows.
2. The header is fully below the status bar or notch. Status-bar icons are dark and readable.
3. "Continue with Google" opens a sheet "Your name in the league". Empty name is refused. Typing a name and tapping "Enter Silly Point" opens the Matches screen with a toast "Signed in as ...".
4. The bottom tab bar (Matches, Banter, Tables, Sponsors, League) sits above the gesture bar, not under it.
5. Kill the app and reopen: still signed in, same screen data.
6. League tab, "Your account": shows "Signed in with Google. Test profile, kept on this phone only." Sign out returns to the sign-in screen. Signing in again with "Continue with Apple" works the same way and the earlier name is offered.
7. League tab, "Delete my account", then "Delete my account" in the sheet: returns to the sign-in screen, and after signing in again the sample data is back to its starting state.
8. Hardware back: closes an open sheet first, then leaves a match page, then goes to the Matches tab, then leaves the app. On the sign-in screen it leaves the app.
9. Switch to Admin (top right). The lime button on Matches reads "SCORE THE LIVE MATCH". Tap it: the scoring desk shows the short green board, the batters, the over circles, run keys 0 1 2 3 4 6 (six in lime) and WICKET, WIDE, NO BALL, BYE, LEG BYE, UNDO. On a normal-height phone the run keys are on screen without scrolling. Score a few balls, tap UNDO once. Kill and reopen the app: the balls are still there.
10. Banter tab: tap "Chirp", type, post. With the keyboard open the text box stays visible.
11. Banter tab, "+ Add sticker": pick a picture from the phone. It appears in the tray and can be attached to a chirp.
12. Sponsor links: switch to Sponsor, post a board with a real phone number, switch to Admin and approve it, switch to Member. On the Sponsors tab the board's link opens outside the app (dialler, WhatsApp or browser) and back returns to the app. (Sample boards show their contact as plain text on purpose.)
13. There is no "Print scorecard" button inside the app (it exists only in a desktop browser).
14. Matches as Member: "MATCH DAY" headline over the batter picture, one lime button, a "LIVE NOW" green board, "RECENT MATCHES" rows each with a lime result chip. Open a recent match: "MATCH RESULT", trophy picture, lime brush banner with the result, both team scores, red "OFFICIAL, LOCKED" stamp and a green "PLAYER OF THE MATCH" card.
15. Open the live match: "LIVE SCORE", big green board with the batting side and score, the two batters (lime marker and a star on the striker), the bowler, and "THIS OVER" circles.

Report the result of each test, the Capacitor version used, and attach `app-debug.apk`.

## Rules for changes

- Keep the app as one file, `www/index.html`. After any edit run `npx cap sync`.
- Do not change the saved-data key (`sillypoint.demo.v1`) or its fields. People's saved leagues must keep loading.
- Light theme only. No dark mode.
- The look follows the owner's design picture: page cream `#F8EED8`, tan rows `#F0E1C6`, deep green `#03301A`, lime `#CDEA26`, red `#C62828`, heavy italic headlines (Anton), narrow body text. Do not restyle it.
- The batter and trophy pictures are cut from the owner's design picture and stored inside `index.html` as WebP. Swap them only for artwork the owner supplies.
- No company name in the app. "Prepared by: Shahid PK" stays in League, About, unless the owner says to remove it.
- The two sign-in buttons are plain text on purpose. Before a store release they must be replaced with the official Google and Apple button artwork, taken from Google's and Apple's own branding kits, never redrawn. That is a Phase 2 task.

## Known limits (by design, not bugs)

- Everything is stored on the phone. Two phones do not see each other's leagues, scores or chirps until the back end exists.
- The Member, Admin, Sponsor switch at the top is a preview control. It disappears when real accounts and roles exist.
- Leagues, players and sponsors in a fresh install are made-up sample data, marked "Demo, sample data".
- Sticker pictures are shrunk to 128 px and kept on the phone only.

## Phase 2 outline (later, do not start now)

1. Owner supplies what `OWNER_SETUP.md` lists: a Firebase project with Google and Apple providers enabled, `google-services.json` for Android, `GoogleService-Info.plist` for iPhone, and the Apple Developer items.
2. Install `@capacitor-firebase/authentication` and `firebase`, sync, and follow that plugin's current `docs/setup-google.md` and `docs/setup-apple.md` exactly (Gradle variables, SHA-1 fingerprints, URL schemes, the Sign in with Apple capability in Xcode). Add to `capacitor.config.json`:
   ```json
   "FirebaseAuthentication": { "skipNativeAuth": false, "providers": ["google.com", "apple.com"] }
   ```
3. No change to `www/index.html` should be needed: the `AUTH` block finds the plugin and the same two buttons run the real sign-in. The dashed "not connected" note disappears by itself.
4. Phase 2 acceptance: Google account picker opens and returns to the name step showing the account email; Apple sign-in does the same; cancelling shows "... sign-in did not finish" on the sign-in screen; kill and reopen stays signed in; Sign out signs out of the provider; "Delete my account" removes the Firebase user (if Firebase answers "requires recent authentication", the sheet says to sign in again and retry); a test profile made in Phase 1 is sent back to the sign-in screen once.
5. Shared data (leagues, scores, chirps, sponsor boards, roles, moderation) is a separate back-end job with its own spec.
