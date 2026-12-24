import { applyRules, loadSettings } from "./core.js";

// Rules persist between sessions; this creates them on install and refreshes them after updates.
const refresh = async () => applyRules(await loadSettings());
chrome.runtime.onInstalled.addListener(refresh);
chrome.runtime.onStartup.addListener(refresh);
