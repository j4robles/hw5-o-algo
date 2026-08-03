const STORAGE_KEY = "theme-preference";
const VALID = ["light", "dark", "auto"];
const root = document.documentElement;

const mq = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;

function safeGet() {
    try { return localStorage.getItem(STORAGE_KEY); }
    catch (_) { return null; }
}
function safeSet(value) {
    try { localStorage.setItem(STORAGE_KEY, value); return true; }
    catch (_) { return false; }
}

function resolve(pref) {
    if (pref === "light" || pref === "dark") return pref;
    return (mq && mq.matches) ? "dark" : "light";
}

function apply(pref) {
    root.setAttribute("data-theme", resolve(pref));
    root.setAttribute("data-theme-pref", pref);
}

let current = root.getAttribute("data-theme-pref") 
    || safeGet() 
    || "auto";
if (VALID.indexOf(current) === -1) current = "auto";

const radios = Array.from(document.querySelectorAll('input[name="theme"]'));
const byValue = {};
radios.forEach((r) => { byValue[r.value] = r; });
if (byValue[current]) byValue[current].checked = true;

radios.forEach((radio) => {
    radio.addEventListener("change", () => {
        if (!radio.checked) return;
        current = radio.value;
        apply(current);
        safeSet(current);
    });
});

function onSystemChange() {
    if (current === "auto") apply("auto");
}
if (mq) {
    mq.addEventListener("change", onSystemChange);
}

window.addEventListener("storage", (e) => {
    if (e.key !== STORAGE_KEY) return;
    let next = e.newValue;
    if (VALID.indexOf(next) === -1) next = "auto";
    current = next;
    if (byValue[current]) byValue[current].checked = true;
    apply(current);
});

apply(current);