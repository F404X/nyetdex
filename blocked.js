import { isYandexHost, loadSettings, saveSettings } from "./core.js";
import { resolveLang, t, translatePage } from "./i18n.js";

const lang = resolveLang((await loadSettings()).lang);
translatePage(lang);
document.title = t(lang, "blockedTitle");

// Any site can link here, so only accept real Yandex web addresses from the hash.
let target = null;
try {
  const url = new URL(location.hash.slice(1));
  if (/^https?:$/.test(url.protocol) && isYandexHost(url.hostname)) target = url;
} catch {}

document.getElementById("host").textContent = target?.hostname ?? "";
document.getElementById("allow").hidden = !target;
document.getElementById("back").hidden = history.length < 2;
document.getElementById("back").addEventListener("click", () => history.back());
document.getElementById("allow").addEventListener("click", async () => {
  await saveSettings({ blockAll: false });
  location.replace(target.href);
});
