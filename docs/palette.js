const P = {
    shades: [
        "50", "100", "150", "200",
        "300", "400", "500", "600",
        "700", "800", "850", "900", "950",
    ],
    primaryShade: { dark: "400", light: "600" },
    base: {
        dark: {
            bg: "#100E0C",
            "bg-2": "#1C1916",
            "bg-3": "#26231F",
            "bg-4": "#322F2B",
            "bg-5": "#403C38",
            tx: "#F5EDD8",
            "tx-2": "#D8CEBC",
            "tx-3": "#A89A88",
            "tx-4": "#887768",
            "tx-5": "#6C6155",
        },
        light: {
            bg: "#FAF6E9",
            "bg-2": "#EFEAD9",
            "bg-3": "#E2DCCB",
            "bg-4": "#D2CCBC",
            "bg-5": "#BEB7A7",
            tx: "#1A1512",
            "tx-2": "#3D3228",
            "tx-3": "#6A5C4C",
            "tx-4": "#7F705F",
            "tx-5": "#948877",
        },
    },
};

const ACCENT_ORDER = ["ember", "clay", "amber", "moss", "fern", "teal", "delft", "iris", "plum", "rose"];
const PORTS = [
    { name: "VS Code",  cat: "Editor",   sub: "Marketplace · v2.0",   url: "https://github.com/flynt-theme/flynt-vscode" },
    { name: "Zed",      cat: "Editor",   sub: "Extensions · v2.0",    url: "https://github.com/flynt-theme/flynt-zed" },
    { name: "Helix",    cat: "Editor",   sub: "Built-in · TOML",      url: "https://github.com/flynt-theme/flynt-helix" },
    { name: "Ghostty",  cat: "Terminal", sub: "macOS & Linux",        url: "https://github.com/flynt-theme/flynt-ghostty" },
    { name: "iTerm2",   cat: "Terminal", sub: "macOS · .itermcolors", url: "https://github.com/flynt-theme/flynt-iterm2" },
    { name: "Warp",     cat: "Terminal", sub: "YAML · Dark/Light",    url: "https://github.com/flynt-theme/flynt-warp" },
    { name: "Obsidian", cat: "Notes",    sub: "Community · v2.0",     url: "https://github.com/flynt-theme/flynt-obsidian" },
];

const accents = {};
const urlTheme = new URLSearchParams(window.location.search).get("theme");
let theme = urlTheme === "dark" || urlTheme === "light" ? urlTheme : "dark";
let copyFmt = "hex";
let langId = "ts";
let portCat = "all";
let portQuery = "";
document.documentElement.dataset.theme = theme;

const base = () => P.base[theme];
const primary = (name) => accents[name][P.primaryShade[theme]];
const tokenHex = (token) => base()[token] ?? primary(token);

function srgbToLin(x) { return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }
function lum(hex) {
    const h = hex.slice(1);
    return 0.2126 * srgbToLin(parseInt(h.slice(0, 2), 16) / 255)
        + 0.7152 * srgbToLin(parseInt(h.slice(2, 4), 16) / 255)
        + 0.0722 * srgbToLin(parseInt(h.slice(4, 6), 16) / 255);
}
function contrastRatio(a, b) {
    const l1 = lum(a), l2 = lum(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function formatVal(name, hex) {
    if (copyFmt === "hex") return hex;
    if (copyFmt === "rgb") {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgb(${r}, ${g}, ${b})`;
    }
    return `var(--${name})`;
}

function copy(val) {
    navigator.clipboard?.writeText(val);
    const toast = document.getElementById("toast");
    toast.textContent = "Copied " + val;
    toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove("show"), 1400);
}

// ── 20-Language Editor Preview ───────────────────────────────────────────────

const c = (tok, text, ital) => `<span style="color:var(--${tok})${ital ? ";font-style:italic" : ""}">${text}</span>`;
const kw = (t) => c("tx-4", t);
const op = (t) => c("rose", t);
const str = (t) => c("delft", t);
const esc = (t) => c("iris", t);
const num = (t) => c("teal", t);
const fn = (t) => c("amber", t);
const v = (t) => c("tx-2", t);
const prop = (t) => c("tx-3", t);
const ty = (t) => c("fern", t);
const cls = (t) => c("moss", t);
const dec = (t) => c("clay", t);
const ns = (t) => c("plum", t);
const cmt = (t) => c("tx-5", t, true);
const p = (t) => c("tx", t);

const LANGS = [
    { id: "ts", label: "TypeScript", file: "cache.ts", active: 4, lines: [
        cmt("// Bounded palette lookup"),
        `${kw("import")} ${p("{")} ${cls("Palette")}${p(",")} ${ns("oklch")} ${p("}")} ${kw("from")} ${str('"./palette"')}${p(";")}`,
        dec("@sealed"),
        `${kw("export class")} ${cls("ThemeCache")}${p("&lt;")}${ty("string")}${p("&gt; {")}`,
        `  ${fn("resolve")}${p("(")}${v("key")}${p(":")} ${ty("string")}${p("):")} ${cls("Palette")} ${op("|")} ${v("null")} ${p("{")}`,
        `    ${kw("const")} ${v("re")} ${op("=")} ${esc("/^[a-z0-9-]+$/i")}${p(";")}`,
        `    ${kw("if")} ${p("(")}${op("!")}${v("re")}${p(".")}${fn("test")}${p("(")}${v("key")}${p("))")} ${kw("return")} ${v("null")}${p(";")}`,
        `    ${kw("return")} ${ns("oklch")}${p(".")}${fn("lookup")}${p("(")}${v("key")}${p(",")} ${num("400")}${p(");")}`,
        `  ${p("}")}`,
        p("}"),
    ]},
    { id: "js", label: "JavaScript", file: "theme.js", active: 3, lines: [
        cmt("// Resolve active shade for mode"),
        `${kw("export function")} ${fn("getPrimary")}${p("(")}${v("shades")}${p(",")} ${v("mode")}${p(") {")}`,
        `  ${kw("const")} ${v("stop")} ${op("=")} ${v("mode")} ${op("===")} ${str('"dark"')} ${op("?")} ${str('"400"')} ${op(":")} ${str('"600"')}${p(";")}`,
        `  ${kw("return")} ${v("shades")}${p("[")}${v("stop")}${p("]")} ${op("??")} ${str('"#D59C3A"')}${p(";")}`,
        p("}"),
        `${kw("const")} ${v("ratio")} ${op("=")} ${fn("contrast")}${p("(")}${v("amber")}${p(",")} ${v("bg")}${p(");")} ${cmt("// 7.93:1")}`,
    ]},
    { id: "py", label: "Python", file: "palette.py", active: 4, lines: [
        cmt("# Compute OKLCH swatch for a shade stop"),
        `${kw("from")} ${ns("dataclasses")} ${kw("import")} ${cls("dataclass")}`,
        dec("@dataclass(frozen=True)"),
        `${kw("class")} ${cls("Swatch")}${p(":")}`,
        `    ${prop("hex")}${p(":")} ${ty("str")} ${op("=")} ${str('"#D59C3A"')}`,
        `    ${prop("contrast")}${p(":")} ${ty("float")} ${op("=")} ${num("7.93")}`,
        `${kw("def")} ${fn("is_accessible")}${p("(")}${v("s")}${p(":")} ${cls("Swatch")}${p(")")} ${op("-&gt;")} ${ty("bool")}${p(":")}`,
        `    ${kw("return")} ${v("s")}${p(".")}${prop("contrast")} ${op("&gt;=")} ${num("4.5")}`,
    ]},
    { id: "rs", label: "Rust", file: "palette.rs", active: 3, lines: [
        cmt("// Mode-aware OKLCH stop resolver"),
        dec("#[derive(Debug, Clone)]"),
        `${kw("pub struct")} ${cls("Swatch")} ${p("{")} ${kw("pub")} ${prop("hex")}${p(":")} ${ty("&amp;'static str")}${p(",")} ${kw("pub")} ${prop("l")}${p(":")} ${ty("f32")} ${p("}")}`,
        `${kw("pub fn")} ${fn("primary_stop")}${p("(")}${v("dark")}${p(":")} ${ty("bool")}${p(")")} ${op("-&gt;")} ${ty("u16")} ${p("{")}`,
        `    ${kw("match")} ${v("dark")} ${p("{")}`,
        `        ${v("true")} ${op("=&gt;")} ${num("400")}${p(",")}`,
        `        ${v("false")} ${op("=&gt;")} ${num("600")}${p(",")}`,
        `    ${p("}")}`,
        p("}"),
    ]},
    { id: "go", label: "Go", file: "main.go", active: 4, lines: [
        cmt("// Load palette variant from JSON"),
        `${kw("package")} ${ns("palette")}`,
        `${kw("type")} ${cls("Token")} ${kw("struct")} ${p("{")} ${prop("Name")} ${ty("string")}${p(";")} ${prop("Hex")} ${ty("string")} ${p("}")}`,
        `${kw("func")} ${fn("PrimaryStop")}${p("(")}${v("variant")} ${ty("string")}${p(")")} ${ty("string")} ${p("{")}`,
        `    ${kw("if")} ${v("variant")} ${op("==")} ${str('"light"')} ${p("{")}`,
        `        ${kw("return")} ${str('"600"')}`,
        `    ${p("}")}`,
        `    ${kw("return")} ${str('"400"')}`,
        p("}"),
    ]},
    { id: "java", label: "Java", file: "Palette.java", active: 3, lines: [
        cmt("// Immutable Flynt swatch"),
        `${kw("public record")} ${cls("Swatch")}${p("(")}${ty("String")} ${v("name")}${p(",")} ${ty("String")} ${v("hex")}${p(") {")}`,
        `    ${dec("@Override")}`,
        `    ${kw("public")} ${ty("String")} ${fn("toString")}${p("() {")}`,
        `        ${kw("return")} ${v("name")} ${op("+")} ${str('": "')} ${op("+")} ${v("hex")}${p(";")}`,
        `    ${p("}")}`,
        p("}"),
    ]},
    { id: "c", label: "C", file: "color.c", active: 3, lines: [
        cmt("/* Relative sRGB luminance */"),
        `${dec("#include")} ${str("&lt;math.h&gt;")}`,
        `${kw("double")} ${fn("luminance")}${p("(")}${ty("double")} ${v("r")}${p(",")} ${ty("double")} ${v("g")}${p(",")} ${ty("double")} ${v("b")}${p(") {")}`,
        `    ${kw("return")} ${num("0.2126")} ${op("*")} ${v("r")} ${op("+")} ${num("0.7152")} ${op("*")} ${v("g")} ${op("+")} ${num("0.0722")} ${op("*")} ${v("b")}${p(";")}`,
        p("}"),
    ]},
    { id: "cpp", label: "C++", file: "theme.cpp", active: 3, lines: [
        cmt("// Contrast ratio helper"),
        `${kw("namespace")} ${ns("flynt")} ${p("{")}`,
        `${kw("constexpr double")} ${fn("contrast")}${p("(")}${ty("double")} ${v("hi")}${p(",")} ${ty("double")} ${v("lo")}${p(") {")}`,
        `    ${kw("return")} ${p("(")}${v("hi")} ${op("+")} ${num("0.05")}${p(")")} ${op("/")} ${p("(")}${v("lo")} ${op("+")} ${num("0.05")}${p(");")}`,
        p("}"),
        p("}"),
    ]},
    { id: "cs", label: "C#", file: "Theme.cs", active: 3, lines: [
        cmt("// Variant stop lookup"),
        `${kw("public sealed class")} ${cls("ThemeService")} ${p("{")}`,
        `    ${kw("public")} ${ty("string")} ${fn("GetStop")}${p("(")}${ty("bool")} ${v("isDark")}${p(")")} ${op("=&gt;")}`,
        `        ${v("isDark")} ${op("?")} ${str('"400"')} ${op(":")} ${str('"600"')}${p(";")}`,
        p("}"),
    ]},
    { id: "swift", label: "Swift", file: "Flynt.swift", active: 3, lines: [
        cmt("// SwiftUI warm surface token"),
        `${kw("struct")} ${cls("FlyntTheme")} ${p("{")}`,
        `    ${kw("let")} ${prop("amber")}${p(":")} ${ty("String")} ${op("=")} ${str('"#D59C3A"')}`,
        `    ${kw("func")} ${fn("stop")}${p("(")}${v("dark")}${p(":")} ${ty("Bool")}${p(")")} ${op("-&gt;")} ${ty("Int")} ${p("{")} ${v("dark")} ${op("?")} ${num("400")} ${op(":")} ${num("600")} ${p("}")}`,
        p("}"),
    ]},
    { id: "kt", label: "Kotlin", file: "Flynt.kt", active: 2, lines: [
        cmt("// Flynt accent pair"),
        `${kw("data class")} ${cls("Accent")}${p("(")}${kw("val")} ${prop("dark")}${p(":")} ${ty("String")}${p(",")} ${kw("val")} ${prop("light")}${p(":")} ${ty("String")}${p(")")}`,
        `${kw("fun")} ${fn("pick")}${p("(")}${v("a")}${p(":")} ${cls("Accent")}${p(",")} ${v("dark")}${p(":")} ${ty("Boolean")}${p(")")} ${op("=")} ${kw("if")} ${p("(")}${v("dark")}${p(")")} ${v("a")}${p(".")}${prop("dark")} ${kw("else")} ${v("a")}${p(".")}${prop("light")}`,
    ]},
    { id: "rb", label: "Ruby", file: "flynt.rb", active: 2, lines: [
        cmt("# Select Flynt shade stop"),
        `${kw("class")} ${cls("Flynt")}`,
        `  ${kw("def")} ${fn("primary_stop")}${p("(")}${v("mode")}${p(")")}`,
        `    ${v("mode")} ${op("==")} ${str(":dark")} ${op("?")} ${num("400")} ${op(":")} ${num("600")}`,
        `  ${kw("end")}`,
        kw("end"),
    ]},
    { id: "php", label: "PHP", file: "Theme.php", active: 2, lines: [
        cmt("// Resolve Flynt primary hex"),
        `${kw("function")} ${fn("flynt_accent")}${p("(")}${ty("string")} ${v("$mode")}${p("):")} ${ty("string")} ${p("{")}`,
        `    ${kw("return")} ${v("$mode")} ${op("===")} ${str("'dark'")} ${op("?")} ${str("'#D59C3A'")} ${op(":")} ${str("'#8B5F05'")}${p(";")}`,
        p("}"),
    ]},
    { id: "html", label: "HTML", file: "index.html", active: 2, lines: [
        cmt("&lt;!-- Flynt theme root --&gt;"),
        `${p("&lt;")}${cls("section")} ${prop("id")}${op("=")}${str('"hero"')} ${prop("data-theme")}${op("=")}${str('"dark"')}${p("&gt;")}`,
        `  ${p("&lt;")}${cls("h1")}${p("&gt;")}${v("Warm tones. Zero visual noise.")}${p("&lt;/")}${cls("h1")}${p("&gt;")}`,
        `  ${p("&lt;")}${cls("a")} ${prop("href")}${op("=")}${str('"#palette"')}${p("&gt;")}${v("Explore Palette")}${p("&lt;/")}${cls("a")}${p("&gt;")}`,
        `${p("&lt;/")}${cls("section")}${p("&gt;")}`,
    ]},
    { id: "css", label: "CSS", file: "flynt.css", active: 2, lines: [
        cmt("/* Flynt 2.0 Dark tokens */"),
        `${cls(":root")} ${p("{")}`,
        `  ${prop("--bg")}${p(":")} ${num("#100E0C")}${p(";")}`,
        `  ${prop("--tx")}${p(":")} ${num("#F5EDD8")}${p(";")}`,
        `  ${prop("--amber")}${p(":")} ${num("#D59C3A")}${p(";")}`,
        p("}"),
    ]},
    { id: "sql", label: "SQL", file: "themes.sql", active: 2, lines: [
        cmt("-- Query accessible Flynt accents"),
        `${kw("SELECT")} ${prop("name")}${p(",")} ${prop("hex")}${p(",")} ${prop("contrast")}`,
        `${kw("FROM")} ${cls("flynt_palette")}`,
        `${kw("WHERE")} ${prop("shade")} ${kw("IN")} ${p("(")}${num("400")}${p(",")} ${num("600")}${p(")")} ${kw("AND")} ${prop("contrast")} ${op("&gt;=")} ${num("5.0")}${p(";")}`,
    ]},
    { id: "json", label: "JSON", file: "palette.json", active: 2, lines: [
        p("{"),
        `  ${prop('"name"')}${p(":")} ${str('"Flynt"')}${p(",")}`,
        `  ${prop('"version"')}${p(":")} ${str('"2.0.0"')}${p(",")}`,
        `  ${prop('"amber"')}${p(": {")} ${prop('"400"')}${p(":")} ${str('"#D59C3A"')}${p(",")} ${prop('"600"')}${p(":")} ${str('"#8B5F05"')} ${p("}")}`,
        p("}"),
    ]},
    { id: "yaml", label: "YAML", file: "flynt-dark.yaml", active: 2, lines: [
        cmt("# Warp terminal theme"),
        `${prop("accent")}${p(":")} ${str("'#D59C3A'")}`,
        `${prop("background")}${p(":")} ${str("'#100E0C'")}`,
        `${prop("foreground")}${p(":")} ${str("'#F5EDD8'")}`,
        `${prop("details")}${p(":")} ${v("darker")}`,
    ]},
    { id: "sh", label: "Bash", file: "build.sh", active: 1, lines: [
        cmt("# Build and verify all Flynt ports"),
        `${fn("strike")} ${v("build")} ${str("theme.tmpl")} ${op("--out")} ${v("themes/")} ${op("--check")}`,
        `${kw("echo")} ${str('"Flynt 2.0 verified"')}`,
    ]},
    { id: "md", label: "Markdown", file: "README.md", active: 2, lines: [
        `${p("#")} ${p("Flynt 2.0")}`,
        v("Warm tones. Zero visual noise."),
        `${p("-")} ${fn("[Palette]")}${p("(")}${str("https://flynt-theme.github.io/flynt")}${p(")")}`,
        `${p("-")} ${cls("`brew install flynt-theme/tap/strike`")}`,
    ]},
];

function initLangSelect() {
    const sel = document.getElementById("lang-select");
    sel.innerHTML = LANGS.map((l) => `<option value="${l.id}">${l.label}</option>`).join("");
    sel.onchange = (e) => {
        langId = e.target.value;
        renderEditor();
    };
}

function renderEditor() {
    const item = LANGS.find((l) => l.id === langId) || LANGS[0];
    document.getElementById("ed-file").textContent = item.file;
    document.getElementById("ed-code").innerHTML = item.lines
        .map((l, i) => `<div class="${i === item.active ? "active-ln" : ""}"><span class="ln">${i + 1}</span>${l}</div>`)
        .join("");
}

// ── Palette Rendering ────────────────────────────────────────────────────────

function makeCard(name, hex, showCr) {
    const bgHex = base().bg;
    const val = formatVal(name, hex);
    const crHtml = showCr ? `<span class="sw-cr">${contrastRatio(hex, bgHex).toFixed(1)}:1</span>` : "";
    return `<div class="sw-card" data-copy="${val}" title="Click to copy ${val}">
        <div class="sw-chip" style="background:${hex}"></div>
        <div class="sw-top"><span>${name}</span>${crHtml}</div>
        <div class="sw-val">${val}</div>
    </div>`;
}

function renderPalette() {
    const b = base();
    document.getElementById("base-bg").innerHTML = ["bg", "bg-2", "bg-3", "bg-4", "bg-5"]
        .map((k) => makeCard(k, b[k], false)).join("");
    document.getElementById("base-tx").innerHTML = ["tx", "tx-2", "tx-3", "tx-4", "tx-5"]
        .map((k) => makeCard(k, b[k], true)).join("");
    document.getElementById("accent-grid").innerHTML = ACCENT_ORDER
        .map((name) => makeCard(name, primary(name), true)).join("");

    const pri = P.primaryShade[theme];
    const lastIdx = P.shades.length - 1;
    let m = `<div></div>`;
    for (const sh of P.shades) {
        m += `<div class="m-hdr ${sh === pri ? "pri" : ""}">${sh}</div>`;
    }
    for (const name of ACCENT_ORDER) {
        m += `<div class="m-lbl">${name}</div>`;
        P.shades.forEach((sh, idx) => {
            const hex = accents[name][sh];
            const val = formatVal(`${name}-${sh}`, hex);
            const cls = [
                "m-cell",
                sh === pri ? "pri" : "",
                idx === 0 ? "first" : "",
                idx === lastIdx ? "last" : "",
            ].filter(Boolean).join(" ");
            m += `<div class="${cls}" style="background:${hex}" title="${name}-${sh}: ${val}" data-copy="${val}" data-name="${name}-${sh}" data-hex="${hex}"></div>`;
        });
    }
    const grid = document.getElementById("shade-grid");
    grid.innerHTML = m;

    const meta = document.getElementById("matrix-meta");
    const defaultMeta = () => {
        const modeLabel = theme === "dark" ? "Dark" : "Light";
        meta.innerHTML = `<span class="matrix-meta-left"><span class="matrix-meta-dot" style="background:var(--amber)"></span><span class="matrix-meta-tok">Primary stop ${pri}</span><span class="matrix-meta-val">${modeLabel} mode</span></span><span class="matrix-meta-hint">Hover to inspect · Click any swatch to copy</span>`;
    };
    defaultMeta();

    grid.querySelectorAll(".m-cell").forEach((cell) => {
        cell.onmouseenter = () => {
            const hex = cell.dataset.hex;
            const cr = contrastRatio(hex, b.bg);
            const crCls = cr >= 4.5 ? "matrix-meta-cr" : "matrix-meta-cr low";
            meta.innerHTML = `<span class="matrix-meta-left"><span class="matrix-meta-dot" style="background:${hex}"></span><span class="matrix-meta-tok">${cell.dataset.name}</span><span class="matrix-meta-val">${cell.dataset.copy}</span><span class="${crCls}">${cr.toFixed(2)}:1 on bg</span></span><span class="matrix-meta-hint">Click to copy</span>`;
        };
    });
    grid.onmouseleave = defaultMeta;

    document.querySelectorAll("[data-copy]").forEach((el) => {
        el.onclick = () => copy(el.dataset.copy);
    });
}

// ── Ports ────────────────────────────────────────────────────────────────────

function renderPorts() {
    const list = PORTS.filter((p) =>
        (portCat === "all" || p.cat === portCat) &&
        (p.name.toLowerCase().includes(portQuery) || p.cat.toLowerCase().includes(portQuery))
    );
    document.getElementById("ports-grid").innerHTML = list.map((p) => `
        <a class="port-card" href="${p.url}" target="_blank" rel="noopener noreferrer">
            <div><div class="port-name">${p.name}</div><div class="port-sub">${p.sub}</div></div>
            <span class="port-tag">${p.cat}</span>
        </a>
    `).join("");
}

// ── Style Guide ──────────────────────────────────────────────────────────────

const THEAD = `<thead><tr><th>Role</th><th>Token</th><th>Intent</th></tr></thead>`;

const GUIDE = {
    interface: [
        { role: "Accent",  token: "amber", intent: "Primary interactive - focused borders, active tabs, cursor" },
        { role: "Error",   token: "ember", intent: "Errors, failed validation, destructive states" },
        { role: "Warning", token: "clay",  intent: "Warnings, deprecations, recoverable issues" },
        { role: "Success", token: "moss",  intent: "Confirmations, passing tests, added diffs" },
    ],
    syntax: [
        { role: "Keyword",       token: "tx-4",  intent: "Reserved words - muted so they recede behind identifiers" },
        { role: "Operator",      token: "rose",  intent: "Mathematical and logical operators" },
        { role: "String",        token: "delft", intent: "String literals and quoted content" },
        { role: "String escape", token: "iris",  intent: "Escape sequences inside strings" },
        { role: "Number",        token: "teal",  intent: "Numeric literals" },
        { role: "Regex",         token: "iris",  intent: "Regular expressions" },
        { role: "Function",      token: "amber", intent: "Function names at definition and call sites" },
        { role: "Parameter",     token: "tx-2",  intent: "Function parameters - neutral weight" },
        { role: "Variable",      token: "tx-2",  intent: "Variables and general identifiers" },
        { role: "Constant",      token: "tx-2",  intent: "Constants - same weight as variables" },
        { role: "Property",      token: "tx-3",  intent: "Object keys and struct fields" },
        { role: "Type",          token: "fern",  intent: "Built-in type names" },
        { role: "Class",         token: "moss",  intent: "User-defined class and type declarations" },
        { role: "Tag",           token: "moss",  intent: "HTML and JSX element tags" },
        { role: "Decorator",     token: "clay",  intent: "Decorators and annotations" },
        { role: "Namespace",     token: "plum",  intent: "Module and namespace qualifiers" },
        { role: "Comment",       token: "tx-5",  intent: "Comments - receded behind code" },
        { role: "Punctuation",   token: "tx",    intent: "Braces, brackets, delimiters - full contrast" },
    ],
    markup: [
        { role: "Heading",        token: "tx",    intent: "H1 to H6 descend through the text scale" },
        { role: "Bold",           token: "tx-2",  intent: "Bold emphasis" },
        { role: "Italic",         token: "tx-3",  intent: "Italic emphasis" },
        { role: "Internal link",  token: "amber", intent: "Links to notes within the vault" },
        { role: "External link",  token: "teal",  intent: "Links to external URLs" },
        { role: "Unresolved",     token: "clay",  intent: "Links to notes that do not exist yet" },
        { role: "Code",           token: "moss",  intent: "Inline code and fenced blocks" },
        { role: "Blockquote",     token: "tx-5",  intent: "Quoted passages - receded" },
        { role: "List marker",    token: "amber", intent: "Bullet points and numbered lists" },
        { role: "Tag",            token: "amber", intent: "Inline tags" },
        { role: "Footnote",       token: "tx-5",  intent: "Footnote references and annotations" },
        { role: "Math",           token: "tx-2",  intent: "Mathematical expressions" },
    ],
};

const ANSI = [
    { n: 0,  name: "black",          token: "bg-2" },
    { n: 1,  name: "red",            token: "ember" },
    { n: 2,  name: "green",          token: "moss" },
    { n: 3,  name: "yellow",         token: "amber" },
    { n: 4,  name: "blue",           token: "delft" },
    { n: 5,  name: "magenta",        token: "plum" },
    { n: 6,  name: "cyan",           token: "teal" },
    { n: 7,  name: "white",          token: "tx-2" },
    { n: 8,  name: "bright black",   token: "bg-5" },
    { n: 9,  name: "bright red",     token: "ember", bright: true },
    { n: 10, name: "bright green",   token: "moss",  bright: true },
    { n: 11, name: "bright yellow",  token: "amber", bright: true },
    { n: 12, name: "bright blue",    token: "delft", bright: true },
    { n: 13, name: "bright magenta", token: "plum",  bright: true },
    { n: 14, name: "bright cyan",    token: "teal",  bright: true },
    { n: 15, name: "bright white",   token: "tx" },
];

function brightShade() { return theme === "dark" ? "300" : "700"; }

function renderGuide() {
    ["interface", "syntax", "markup"].forEach((k) => {
        const rows = GUIDE[k].map((r) => {
            const hex = tokenHex(r.token);
            return `<tr>
                <td>${r.role}</td>
                <td><span class="token-cell" title="${hex} - click to copy" onclick="copy('${hex}')"><span class="dot" style="background:${hex}"></span><code>${r.token}</code></span></td>
                <td>${r.intent}</td>
            </tr>`;
        }).join("");
        document.getElementById(`t-${k}`).innerHTML = THEAD + `<tbody>${rows}</tbody>`;
    });

    const termRows = ANSI.map((entry) => {
        const b = base();
        const hex = b[entry.token] ? b[entry.token] : entry.bright ? accents[entry.token][brightShade()] : primary(entry.token);
        const label = entry.bright ? `${entry.token}-${brightShade()}` : entry.token;
        return `<tr>
            <td class="ansi-n">${entry.n}</td>
            <td>${entry.name}</td>
            <td><span class="token-cell" title="${hex} - click to copy" onclick="copy('${hex}')"><span class="dot" style="background:${hex}"></span><code>${label}</code></span></td>
            <td class="ansi-hex" title="click to copy" onclick="copy('${hex}')">${hex}</td>
        </tr>`;
    }).join("");
    document.getElementById("t-terminal").innerHTML =
        `<thead><tr><th>#</th><th>Name</th><th>Token</th><th>Hex</th></tr></thead><tbody>${termRows}</tbody>`;
}

// ── Theme & Init ─────────────────────────────────────────────────────────────

function renderSwitcher() {
    document.getElementById("mode-dark").classList.toggle("active", theme === "dark");
    document.getElementById("mode-light").classList.toggle("active", theme === "light");
}

function render() {
    renderSwitcher();
    renderEditor();
    renderPalette();
    renderPorts();
    renderGuide();
}

function setTheme(t) {
    theme = t;
    document.documentElement.dataset.theme = theme;
    render();
}

async function init() {
    initLangSelect();
    const resp = await fetch("palette.json");
    const palette = await resp.json();
    for (const [name, shades] of Object.entries(palette.shades)) {
        accents[name] = shades;
    }
    render();
}

document.querySelectorAll("#fmt-pills button").forEach((b) => {
    b.onclick = () => {
        document.querySelectorAll("#fmt-pills button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        copyFmt = b.dataset.fmt;
        renderPalette();
    };
});

document.querySelectorAll("#cat-pills button").forEach((b) => {
    b.onclick = () => {
        document.querySelectorAll("#cat-pills button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        portCat = b.dataset.cat;
        renderPorts();
    };
});

document.getElementById("port-search").addEventListener("input", (e) => {
    portQuery = e.target.value.toLowerCase();
    renderPorts();
});

document.getElementById("strike-cmd").addEventListener("click", () => {
    copy("brew install flynt-theme/tap/strike");
});

document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
    if ((e.key === "d" || e.key === "D") && !e.metaKey && !e.ctrlKey) {
        setTheme(theme === "dark" ? "light" : "dark");
    }
});

init();
