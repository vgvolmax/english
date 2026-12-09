# Android — Semantic Bubble Lab v2.1-alpha

Оболочка Java + Android WebView; данные, интерфейс и тесты берутся напрямую из web/. Приложение не требует сервера, аккаунта, API-ключа или сетевых разрешений. Android 8.0+ (minSdk 26); нужен обновлённый Android System WebView. Включает фундаментальные паспорта v2.0-alpha и прежнюю библиотеку.

## APK через GitHub Actions
Открой [Actions](https://github.com/vgvolmax/english/actions), выбери успешный запуск Android APK и скачай artifact semantic-bubble-lab-debug. Распакуй ZIP, установи app-debug.apk. Это debug APK, не магазинный релиз. Android может запросить разрешение на установку приложений из источника, из которого открывается файл. Не отключай системные меры безопасности целиком.

## Локальная сборка
Потребуются JDK 17, Gradle 8.9, Android SDK Platform 35 и Build Tools 35.0.0. Укажи ANDROID_HOME/ANDROID_SDK_ROOT либо создай android/local.properties с sdk.dir. Gradle wrapper пока не включён, поэтому используется установленный Gradle указанной версии.

```sh
node --check web/app.js
gradle -p android :app:assembleDebug
```

Результат: android/app/build/outputs/apk/debug/app-debug.apk. Проверка на устройстве: adb install -r android/app/build/outputs/apk/debug/app-debug.apk (ADB и USB debugging нужны только для этого варианта).

## Решения и ограничения
Application ID io.github.vgvolmax.english, версия 2.1.0-alpha, versionCode 4. Сборка включает web/index.html, app.js, style.css, ontology.js, visual.js без ручного копирования. WebView загружает только локальные assets; сетевой доступ заблокирован, доступ к произвольным файлам отключён, без JS bridge. Для дальнейшего перехода на стабильный локальный HTTPS-origin рассмотреть WebViewAssetLoader. Состояние учебной сессии по-прежнему временное. Подпись debug может отличаться между CI-запусками, поэтому обновление поверх старого APK не гарантируется. Для стабильных обновлений нужен отдельный release keystore, не хранить его в репозитории. Полноценная проверка на реальном Android обязательна перед заявлением о готовности релиза.
