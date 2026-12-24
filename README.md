# Nyetdex

Browser extension for Opera, Opera GX, Chrome, Edge and Brave. It sends Yandex searches from the
address bar to the search engine you choose, and can optionally block Yandex completely.

## Install in Opera GX
1. On GitHub, click **Code → Download ZIP** and unzip it somewhere permanent. Deleting it removes the extension.
2. Open `opera://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the folder that contains `manifest.json`.
4. In the extension's details, turn on **Allow access to search page results**. Without it, Opera keeps the extension away from Yandex.
5. Open the extension and press **Test a search**.

For private windows, also turn on **Allow in private mode** (Incognito).

## Установка в Opera GX
1. На GitHub нажмите **Code → Download ZIP** и распакуйте архив в постоянное место. Если её удалить, расширение исчезнет.
2. Откройте `opera://extensions` и включите **режим разработчика**.
3. Нажмите **«Загрузить распакованное расширение»** и выберите папку с `manifest.json`.
4. В настройках расширения включите доступ к результатам на странице поиска. Без этого Opera не пустит расширение к Яндексу.
5. Откройте расширение и нажмите **«Проверить поиск»**.

## Limits
- Suggestions shown while typing may still be requested from Yandex. Extensions cannot see those requests, so turn suggestions off in the browser's settings.
- The browser may open an empty connection to Yandex before the redirect happens. The search text is not sent, but Yandex could see your IP address.
- "Block all" does not cover `yandexcloud.net` (it hosts other companies' sites) or separately branded services such as Kinopoisk.
- No data is collected. Settings stay on the device.

## License
Apache License 2.0, see `LICENSE`. Fonts: IBM Plex Sans and Space Grotesk, SIL Open Font License (see `fonts/`).
