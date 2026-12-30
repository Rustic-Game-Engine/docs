# Build for Android

Generate a debug APK or a signed release bundle and check the WebView runtime.

## Android APK and AAB

Select **Android APK (debug)** or **Android App Bundle (release)**. The editor **generates the Android project itself** and packages the same compiled game as local app assets. Do not create an `android/` folder or supply an Android app template. The generated app plays locally in Android System WebView, without a game server or an Internet permission. Touch, mouse and hardware-keyboard input use the shared browser player.

The Android player follows the available screen aspect ratio. Rotate the device
or resize the app window to test portrait and landscape framing.

1. Install JDK 17 or newer and Android SDK **platform 36** plus **build-tools 36.0.0**. Accept SDK licenses with `sdkmanager --licenses`. `JAVA_HOME` can point to the JDK, or `java` can be on PATH. Set `ANDROID_HOME`/`ANDROID_SDK_ROOT` if the SDK is not in the standard Android Studio SDK directory.
2. Enter your own **Android package ID**, for example `com.mystudio.mygame`, a positive **version code**, and a numeric **version name** such as `1.0.0`. Increase the version code for each store update.
3. Build. The bundled Gradle 8.13 wrapper downloads its checksum-verified distribution and Android build dependencies on first use, so that first build requires network access unless those tools are already cached. No user Gradle template, Gradle installation or Android NDK is required.
4. Completed `.apk` or `.aab` files appear under `artifacts/`. The generated temporary Android project is removed after success. APK uses `assembleDebug` and Android's debug signing key. AAB uses `bundleRelease`.

For signed release bundles, set these environment variables before launching the editor:

```text
RUSTIC_ANDROID_KEYSTORE=<absolute path to your keystore>
RUSTIC_ANDROID_STORE_PASSWORD=<store password>
RUSTIC_ANDROID_KEY_ALIAS=<key alias>
RUSTIC_ANDROID_KEY_PASSWORD=<key password>
```

The generated build reads signing credentials from the environment rather than writing them into the project. Keep the keystore outside game assets. Without release signing configuration, an AAB can be produced unsigned; store publication still requires the appropriate signing and testing steps.

Install an APK with `adb install <output>/artifacts/app-0.apk`. An AAB is a publishing artifact, not directly installable with adb. The app requires Android 8.0/API 26 or newer and an updated Android System WebView supporting WebGL 2 and WebAssembly exception handling. The same script/API compatibility limits as static website builds apply.

[Back to Build and distribute a project](/docs/guides/editor/build-project)
