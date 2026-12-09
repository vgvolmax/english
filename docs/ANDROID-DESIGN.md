# Android migration design

Goal: package the existing v1.1 application without losing its working source or semantic research. Alternatives: full native rewrite (expensive, duplicates UI work), Capacitor (more dependencies and generated project), minimal WebView (chosen as migration default, no server or JS bridge). This does not implement v2.0.

Plan: preserve archive hashes; document methodology and decisions; use web/ as canonical assets; implement Android entry activity and Gradle project; validate static web/packaging contract; add CI build with pinned Gradle/JDK/SDK and verify APK contents; verify installation and offline functionality on an Android device separately. No embedded secrets, network permission, or release signing material. Debug artifact only. A future stable local storage design needs migration and backup tests. Build and runtime verification must be reported separately.

References: https://developer.android.com/build/releases/agp-8-7-0-release-notes and https://developer.android.com/reference/android/webkit/WebSettings (API 35, Gradle 8.9, JDK 17; android_asset remains accessible with file access disabled).
