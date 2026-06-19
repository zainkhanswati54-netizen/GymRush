# Getting GymRush onto GitHub & Building APKs With Zero Installs

This guide assumes you have **no Android Studio, no Node.js, nothing**
installed locally. Everything below can be done from a web browser.

## 1. Create the GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Name it something like `gymrush-app`
3. Leave it **Public** or **Private** (either works — private is fine,
   GitHub Actions works the same either way)
4. Don't add a README/.gitignore (we already have them) — click
   **Create repository**

## 2. Upload your project files

You have two options, both entirely browser-based:

### Option A — drag and drop (easiest, no git knowledge needed)
1. On your new empty repo's page, click **uploading an existing file**
2. Unzip `GymRush-CapacitorApp.zip` on your computer first
3. Drag the **contents** of the unzipped `gymrush-app` folder (not the
   folder itself — its contents: `www/`, `package.json`,
   `.github/`, etc.) into the GitHub upload box
4. Scroll down, write a commit message like "Initial commit", click
   **Commit changes**

GitHub's drag-and-drop uploader handles folders fine — it'll
reconstruct the `www/css/`, `www/js/data/` etc. structure
automatically as long as you drop the whole unzipped folder's
contents in one go.

### Option B — GitHub Desktop (if you want ongoing easy updates)
1. Install [GitHub Desktop](https://desktop.github.com/) (a lightweight
   app, not a dev tool — just a way to sync files, like Dropbox)
2. File → Add Local Repository → point it at your unzipped
   `gymrush-app` folder
3. It'll offer to create the repo and publish it — follow the prompts

## 3. Watch the build run automatically

The moment your files land on the `main` branch, the
`.github/workflows/build-android.yml` workflow fires automatically —
no command needed. To watch it:

1. Click the **Actions** tab on your repo
2. You'll see a run called "Build Android APK" — click it
3. It takes a few minutes (downloading Android SDK, building Gradle).
   Green checkmark = success.

## 4. Download your APK

1. Still on that finished workflow run page, scroll to the bottom
2. Under **Artifacts**, click `gymrush-debug-apk` to download a `.zip`
   containing `app-debug.apk`
3. Unzip it, transfer `app-debug.apk` to an Android phone (email it to
   yourself, Google Drive, USB cable, whatever's easiest), and install
   it. You may need to allow "install from unknown sources" once.

That's a fully working, installable Android app — built entirely on
GitHub's servers, nothing installed on your machine.

## 5. Making changes later

Every time you edit a file (through GitHub's web editor — click any
file, hit the pencil ✏️ icon, edit, commit) and push to `main`, the
APK rebuilds automatically. You always pull the latest one from the
Actions tab.

## 6. When you're ready to actually publish to the Play Store

The debug APK from step 4 is great for testing on your own phone, but
the Play Store requires a **signed release build**. That's a separate,
one-time setup — see `SIGNING_SETUP.md` in this repo for the exact
steps (it's also done entirely through GitHub's web interface plus
one small one-time keystore-generation step).

## Troubleshooting

- **Red ❌ on the Actions run?** Click into it, then click the failed
  step to expand the log. The most common first-time issue is a typo
  in a file path — compare against the file list in `BUILD_INSTRUCTIONS.md`.
- **"android/ already exists" type errors after re-running?** The
  workflow only runs `cap add android` if the folder doesn't already
  exist in your repo, so this shouldn't happen — but if you ever
  manually commit an `android/` folder, delete it from the repo and
  let the workflow regenerate it fresh.
