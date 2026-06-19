# Setting Up Signed Release Builds (Play Store)

The debug APK workflow (`build-android.yml`) works with zero setup —
it produces an installable APK for testing, automatically, on every
push.

The **signed release** workflow (`build-release.yml`) needs a one-time
setup so GitHub can sign the build the same way every time (Android
requires every update to an app be signed with the same key forever).

You only need to do this once, before your first Play Store
submission.

## 1. Generate a keystore (your app's signing identity)

You need a JDK installed locally for this one step (or use GitHub
Codespaces / Replit / any cloud shell with Java — you don't need
Android Studio).

```bash
keytool -genkey -v -keystore release-key.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias gymrush
```

It'll ask for a keystore password, your name/org, and a key password.
**Write these down somewhere safe** — losing them means you can never
update your app again under the same listing.

## 2. Convert the keystore to base64

GitHub Secrets only stores text, so the binary `.jks` file needs to be
base64-encoded first:

```bash
base64 -i release-key.jks -o release-key-base64.txt
```

(On Linux, `base64 release-key.jks > release-key-base64.txt` works
too.)

## 3. Add the secrets to your GitHub repo

In your repo on GitHub: **Settings → Secrets and variables → Actions
→ New repository secret**. Add these four:

| Secret name                  | Value                                          |
|-------------------------------|------------------------------------------------|
| `ANDROID_KEYSTORE_BASE64`     | The full contents of `release-key-base64.txt`  |
| `ANDROID_KEYSTORE_PASSWORD`   | The keystore password you set in step 1        |
| `ANDROID_KEY_ALIAS`           | `gymrush` (or whatever alias you used)         |
| `ANDROID_KEY_PASSWORD`        | The key password you set in step 1             |

## 4. Run the release workflow

Go to your repo's **Actions** tab → **Build Signed Release (Play
Store)** → **Run workflow**. When it finishes, download the
`gymrush-release-aab` artifact — that `.aab` file is what you upload
to the [Google Play Console](https://play.google.com/console).

## Important: never commit the keystore file itself

`release-key.jks` and `release-key-base64.txt` should **never** be
committed to the repo — only the base64 text goes into a GitHub
Secret, which is encrypted and not visible in logs. The `.gitignore`
in this project already excludes `*.jks` files as a safety net.
