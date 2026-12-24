import { ENGINES, engineUrl, loadSettings, parseTemplate, saveSettings } from "./core.js";
import { resolveLang, t, translatePage } from "./i18n.js";

const $ = (id) => document.getElementById(id);
const isOpera = /\bOPR\//.test(navigator.userAgent);
let settings = await loadSettings();

for (const [id, name] of [...Object.entries(ENGINES).map(([id, e]) => [id, e.name]), ["custom", null]]) {
  const label = document.createElement("label");
  const input = Object.assign(document.createElement("input"), { type: "radio", name: "engine", value: id });
  const text = document.createElement("span");
  if (name) text.textContent = name;
  else text.dataset.i18n = "custom";
  label.append(input, text);
  $("engine-list").append(label);
}

function render() {
  const lang = resolveLang(settings.lang);
  translatePage(lang);
  document.querySelector(`[name=lang][value=${lang}]`).checked = true;
  document.querySelector(`[name=engine][value=${settings.engine}]`).checked = true;
  $("redirect").checked = settings.redirect;
  $("blockAll").checked = settings.blockAll;
  $("engines").hidden = !settings.redirect;
  $("custom").hidden = settings.engine !== "custom";
  $("custom-url").value = settings.customUrl;
  $("custom-error").hidden = true;
  $("opera").hidden = !isOpera || settings.operaHintDone;

  const state = settings.redirect ? "on" : settings.blockAll ? "blocked" : "off";
  $("route").dataset.state = state;
  $("route-label").textContent = t(lang, { on: "routeOn", blocked: "routeBlocked", off: "routeOff" }[state]);
  $("route-target").textContent =
    state === "blocked" ? t(lang, "blockedWord")
    : state === "off" ? (lang === "ru" ? "Яндексе" : "Yandex")
    : ENGINES[settings.engine]?.name ?? new URL(engineUrl(settings)).hostname;
}

async function save(patch) {
  let failed = false;
  try {
    settings = await saveSettings(patch);
  } catch (error) {
    console.error(error);
    failed = true;
  }
  render();
  $("save-error").hidden = !failed;
}

$("redirect").addEventListener("change", (e) => save({ redirect: e.target.checked }));
$("blockAll").addEventListener("change", (e) => save({ blockAll: e.target.checked }));
for (const el of document.querySelectorAll("[name=lang]")) el.addEventListener("change", () => save({ lang: el.value }));

$("engine-list").addEventListener("change", (e) => {
  if (e.target.value !== "custom" || parseTemplate(settings.customUrl)) return save({ engine: e.target.value });
  // Nothing usable saved yet: ask for the address and keep the current engine until it is valid.
  $("custom").hidden = false;
  $("custom-url").focus();
});

$("custom").addEventListener("submit", (e) => {
  e.preventDefault();
  const url = parseTemplate($("custom-url").value);
  $("custom-error").hidden = Boolean(url);
  if (url) save({ engine: "custom", customUrl: url });
});

$("opera-open").addEventListener("click", () =>
  chrome.tabs.create({ url: `chrome://extensions/?id=${chrome.runtime.id}` }));
$("opera-done").addEventListener("click", () => save({ operaHintDone: true }));
$("test").addEventListener("click", () => chrome.tabs.create({ url: "https://yandex.ru/search/?text=hello+world" }));

render();
