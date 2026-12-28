# 星河导航 Android

This repository includes an Android WebView app that packages the 星河导航 site from `app/src/main/assets/www`. The website is bundled in the APK and works offline; opening a listed site launches the Android browser.

To build locally, install Android SDK Platform 35 and Build Tools 35.0.0, then run Gradle 8.9 with JDK 17:

```sh
gradle assembleDebug
```

The APK is written to `app/build/outputs/apk/debug/app-debug.apk`. Alternatively, run the **Build Android APK** workflow in GitHub Actions and download the `star-river-nav-debug-apk` artifact.