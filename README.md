# Nyetdex

Browser extension for Opera, Opera GX, Chrome, Edge, Brave and Vivaldi. It sends Yandex searches from the
address bar to the search engine you choose, and can optionally block Yandex completely.

[Русская инструкция](#установка)

## Install
1. Download the `nyetdex` zip from [Releases](https://github.com/F404X/nyetdex/releases/latest) and unzip it into its own permanent folder. Deleting the folder removes the extension.
2. Open your browser's extensions page:

   | Browser | Address |
   |---|---|
   | Opera, Opera GX | `opera://extensions` |
   | Chrome | `chrome://extensions` |
   | Edge | `edge://extensions` |
   | Brave | `brave://extensions` |
   | Vivaldi | `vivaldi://extensions` |

3. Turn on **Developer mode**.
4. Click **Load unpacked** and choose the folder that contains `manifest.json`.
5. **Opera and Opera GX only:** open the extension's details and turn on **Allow access to search page results**. Without it, Opera keeps the extension away from Yandex.
6. Open Nyetdex from the extensions menu in the toolbar and press **Test a search**. It should open in the engine you chose.

**Private windows:** open the extension's details and allow it in private windows (Incognito in Chrome, InPrivate in Edge).

**Updating:** replace the files in the same folder with the new version, then press the reload button on the extensions page.

**Other browsers:** other Chromium browsers (version 103 or later) that can load unpacked extensions should work the same way. Firefox and Safari are not supported.

Tested in Chromium. The steps are the same in the browsers above, but not every one has been tested.

## Установка
1. Скачайте zip-архив `nyetdex` со страницы [Releases](https://github.com/F404X/nyetdex/releases/latest) и распакуйте его в отдельную постоянную папку. Если удалить папку, расширение исчезнет.
2. Откройте страницу расширений в своём браузере:

   | Браузер | Адрес |
   |---|---|
   | Opera, Opera GX | `opera://extensions` |
   | Chrome | `chrome://extensions` |
   | Edge | `edge://extensions` |
   | Brave | `brave://extensions` |
   | Vivaldi | `vivaldi://extensions` |

3. Включите **режим разработчика**.
4. Нажмите **«Загрузить распакованное расширение»** и выберите папку, в которой лежит `manifest.json`.
5. **Только Opera и Opera GX:** откройте сведения о расширении и включите доступ к результатам на странице поиска. Без этого Opera не пустит расширение к Яндексу.
6. Откройте Nyetdex через меню расширений на панели инструментов и нажмите **«Проверить поиск»**. Поиск должен открыться в выбранной вами системе.

**Приватные окна:** откройте сведения о расширении и разрешите ему работать в приватном режиме (инкогнито в Chrome, InPrivate в Edge).

**Обновление:** замените файлы в той же папке новой версией и нажмите кнопку обновления на странице расширений.

**Другие браузеры:** другие браузеры на Chromium (версии 103 и новее), которые умеют загружать распакованные расширения, должны работать так же. Firefox и Safari не поддерживаются.

Проверено в Chromium. Шаги одинаковы для браузеров выше, но не каждый из них проверен.

## Limits
- Suggestions shown while typing may still be requested from Yandex. Extensions cannot see those requests, so turn suggestions off in the browser's settings.
- The browser may open an empty connection to Yandex before the redirect happens. The search text is not sent, but Yandex could see your IP address.
- "Block all" does not cover `yandexcloud.net` (it hosts other companies' sites) or separately branded services such as Kinopoisk.
- No data is collected. Settings stay on the device.

## License
GNU General Public License v3.0, see `LICENSE`. Fonts: IBM Plex Sans and Space Grotesk, SIL Open Font License (see `fonts/`).
