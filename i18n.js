const TEXT = {
  en: {
    language: "Language",
    redirect: "Redirect searches",
    redirectHint: "Yandex searches open in your engine",
    engine: "Search engine",
    custom: "Custom",
    customLabel: "Search address, with %s where the query goes",
    save: "Save",
    customError: "Use a full address with %s in it, for example https://example.com/?q=%s. Yandex addresses don't work here.",
    blockAll: "Block all Yandex",
    blockHint: "Every Yandex site and tracker. Maps and logins from Yandex on other sites will stop working.",
    test: "Test a search",
    routeOn: "Searches go to",
    routeOff: "Searches stay on",
    routeBlocked: "Searches are",
    blockedWord: "blocked",
    operaTitle: "One step left in Opera",
    operaText: "Opera keeps extensions away from search pages. In this extension's settings, turn on “Allow access to search page results”.",
    operaOpen: "Open settings",
    operaDone: "I turned it on",
    saveFailed: "The browser refused this change. Nothing was changed.",
    blockedTitle: "Yandex is blocked",
    blockedText: "You turned on “Block all Yandex”, so this page wasn't loaded:",
    blockedBack: "Go back",
    blockedAllow: "Stop blocking and open it",
  },
  ru: {
    language: "Язык",
    redirect: "Перенаправлять поиск",
    redirectHint: "Поиск Яндекса откроется в вашей системе",
    engine: "Поисковая система",
    custom: "Своя",
    customLabel: "Адрес поиска, где %s — место запроса",
    save: "Сохранить",
    customError: "Укажите полный адрес с %s, например https://example.com/?q=%s. Адреса Яндекса не подходят.",
    blockAll: "Блокировать весь Яндекс",
    blockHint: "Все сайты и трекеры Яндекса. Карты и вход через Яндекс на других сайтах перестанут работать.",
    test: "Проверить поиск",
    routeOn: "Поиск идёт в",
    routeOff: "Поиск остаётся в",
    routeBlocked: "Поиск",
    blockedWord: "заблокирован",
    operaTitle: "Остался один шаг в Opera",
    operaText: "Opera не пускает расширения на страницы поиска. В настройках этого расширения включите доступ к результатам на странице поиска.",
    operaOpen: "Открыть настройки",
    operaDone: "Уже включено",
    saveFailed: "Браузер отклонил изменение. Настройки остались прежними.",
    blockedTitle: "Яндекс заблокирован",
    blockedText: "Вы включили «Блокировать весь Яндекс», поэтому страница не загружена:",
    blockedBack: "Назад",
    blockedAllow: "Отключить блокировку и открыть",
  },
};

export const resolveLang = (saved) =>
  TEXT[saved] ? saved : /^(ru|be|kk)\b/i.test(chrome.i18n.getUILanguage()) ? "ru" : "en";

export const t = (lang, key) => TEXT[lang][key];

export function translatePage(lang) {
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = t(lang, el.dataset.i18n);
  for (const el of document.querySelectorAll("[data-i18n-label]")) el.setAttribute("aria-label", t(lang, el.dataset.i18nLabel));
}
