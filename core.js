// Settings and redirect rules, shared by the popup, the blocked page and the background worker.

// Country sites that serve Yandex Search.
const SEARCH_DOMAINS = [
  "ya.ru", "yandex.ru", "yandex.com", "yandex.by", "yandex.kz", "yandex.uz", "yandex.com.tr",
  "yandex.com.am", "yandex.com.ge", "yandex.co.il", "yandex.az", "yandex.ee", "yandex.eu",
  "yandex.fr", "yandex.kg", "yandex.lt", "yandex.lv", "yandex.md", "yandex.tj", "yandex.tm",
  "yandex.ua",
];

// "Block all" also covers Yandex's CDN, ads and analytics. Subdomains are included.
// yandexcloud.net is left out on purpose: it hosts other companies' sites.
const BLOCK_DOMAINS = [
  ...SEARCH_DOMAINS,
  "yandex.net", "yandex.st", "yandex.cloud", "yastatic.net", "webvisor.com", "webvisor.org", "adfox.ru",
];

export const ENGINES = {
  duckduckgo: { name: "DuckDuckGo", url: "https://duckduckgo.com/?q=%s" },
  brave: { name: "Brave", url: "https://search.brave.com/search?q=%s" },
  startpage: { name: "Startpage", url: "https://www.startpage.com/sp/search?query=%s" },
  google: { name: "Google", url: "https://www.google.com/search?q=%s" },
};

const DEFAULTS = {
  redirect: true,
  blockAll: false,
  engine: "duckduckgo",
  customUrl: "",
  lang: null, // null = follow the browser
  operaHintDone: false,
};

const RULE = { redirect: 1, blockedPage: 2, block: 3 };

// The browser only replaces the matched part, so the trailing .* drops Yandex's other parameters.
// Host is matched strictly so market.yandex.ru/search and music.yandex.ru/search are not caught.
const SEARCH_REGEX =
  "^https?://(?:www\\.|m\\.)?(?:yandex\\.[a-z.]+|ya\\.ru)/(?:search|yandsearch|msearch)[a-z/]*\\?(?:.*&)?text=([^&#]+).*$";

export const isYandexHost = (host) =>
  BLOCK_DOMAINS.some((d) => host === d || host.endsWith("." + d));

/** Returns a normalised search template containing %s, or null when the input is unusable. */
export function parseTemplate(input) {
  const token = "NYETDEXQUERY";
  if (!input.includes("%s")) return null;
  try {
    const url = new URL(input.trim().replaceAll("%s", token));
    if (!/^https?:$/.test(url.protocol) || isYandexHost(url.hostname)) return null;
    // Hosts are lower-cased, so a %s in the host makes the token disappear here.
    if (!(url.pathname + url.search + url.hash).includes(token)) return null;
    return url.href.replaceAll(token, "%s");
  } catch {
    return null;
  }
}

export const engineUrl = (s) =>
  (s.engine === "custom" && parseTemplate(s.customUrl)) || (ENGINES[s.engine] ?? ENGINES.duckduckgo).url;

export const loadSettings = () => chrome.storage.local.get(DEFAULTS);

export function buildRules(s) {
  const rules = [];
  if (s.redirect) {
    rules.push({
      id: RULE.redirect,
      priority: 3,
      action: {
        type: "redirect",
        redirect: { regexSubstitution: engineUrl(s).replaceAll("\\", "\\\\").replaceAll("%s", "\\1") },
      },
      condition: { regexFilter: SEARCH_REGEX, requestDomains: SEARCH_DOMAINS, resourceTypes: ["main_frame"] },
    });
  }
  if (s.blockAll) {
    rules.push(
      {
        id: RULE.blockedPage,
        priority: 2,
        action: {
          type: "redirect",
          redirect: { regexSubstitution: chrome.runtime.getURL("blocked.html") + "#\\0" },
        },
        condition: { regexFilter: "^https?://.*", requestDomains: BLOCK_DOMAINS, resourceTypes: ["main_frame"] },
      },
      {
        id: RULE.block,
        priority: 1,
        action: { type: "block" },
        condition: { requestDomains: BLOCK_DOMAINS, excludedResourceTypes: ["main_frame"] },
      },
    );
  }
  return rules;
}

export const applyRules = (s) =>
  chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: Object.values(RULE),
    addRules: buildRules(s),
  });

/** Applies the change first, so settings are never saved in a state the browser refused. */
export async function saveSettings(patch) {
  const next = { ...(await loadSettings()), ...patch };
  await applyRules(next);
  await chrome.storage.local.set(patch);
  return next;
}
