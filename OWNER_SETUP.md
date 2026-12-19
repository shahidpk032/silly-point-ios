# SILLY POINT: OWNER SETUP

Nothing here blocks the Phase 1 build. These are the decisions and accounts only the owner can supply.

## 1. Decide before the first store upload

| Item | Now (placeholder) | Why it matters |
|---|---|---|
| App name | Silly Point (the header shows the one-word mark "SillyPoint", as in your design picture) | Shown under the icon and in the stores. Pick one spelling for the store name. |
| Package id | `com.sillypoint.app` | Permanent once an app is uploaded to Play Console or App Store Connect. |
| App icon | Red ball with lime rays on deep green, from the header mark | Shown on the phone's home screen and in the stores. |
| Pictures | Batter scene and trophy scene, cut from your design picture, about 700 px wide | They look a little soft on sharp screens. Send the artwork at 1500 px or wider, without the phone frame and without the words, and they can be swapped in. |
| Credit line | "Prepared by: Shahid PK" in League, About | Keep or remove for the public app. |

A quick search of Google Play and the App Store did not show a cricket app called "Silly Point". That is not a trademark check.

## 2. Later: connect Google and Apple sign-in

**Firebase (Google account, no cost on the Spark plan, no payment card needed)**

1. Create a Firebase project.
2. Authentication, Sign-in method: enable Google and Apple.
3. Register the Android app with the final package id and download `google-services.json`.
4. Register the iPhone app with the same id and download `GoogleService-Info.plist`.
5. The builder sends back SHA-1 fingerprints (debug and release). Add them to the Android app in Firebase and download a fresh `google-services.json`.

**Apple (paid)**

Sign in with Apple can only be set up by a member of the Apple Developer Program, 99 USD per year. That applies to the Android app too, not only the iPhone app. The same membership is needed to put the iPhone app on TestFlight or the App Store. From that account the builder needs: the App ID with Sign in with Apple switched on, and for Android a Services ID, a Sign in with Apple key, its Key ID and the Team ID, entered in Firebase.

If the Apple cost is not wanted yet, the Android app can go out with Google sign-in only. The iPhone app cannot: Apple's review rule 4.8 requires a privacy-focused sign-in such as Sign in with Apple next to any Google sign-in.

## 3. Later: the back end

Today every league, score, chirp, sticker and sponsor board is saved on one phone. The shared version needs a database with rules for: who is admin of which league, only admins writing scores, sponsors' boards waiting for approval, reports and blocks. This is the largest remaining job and gets its own spec.

## 4. Store rules the app already covers

- **Account deletion:** League, Your account, "Delete my account". Both stores require an in-app way to delete an account when an app lets people create one. Google Play also asks for a web link where deletion can be requested; that page is needed at listing time.
- **Report and block:** every chirp has Report and Block, and admins can remove chirps and mute people. Stores require this for apps with user posts.
- **Sign-in choice on iPhone:** both Google and Apple are offered.

## 5. Still needed at listing time

- Privacy policy URL (what is collected: name, email from sign-in, posts, sticker pictures).
- The account-deletion web link for Google Play.
- Official Google and Apple sign-in button artwork from their own branding kits, in place of the plain text buttons.
- Store screenshots and descriptions.
