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
    { name: "VS Code",      cat: "Editor",   sub: "Marketplace · Open VSX",     kw: "cursor windsurf vscodium antigravity openvsx", url: "https://github.com/flynt-theme/flynt-vscode" },
    { name: "Neovim",       cat: "Editor",   sub: "lazy.nvim · Treesitter",     kw: "nvim vim lua", url: "https://github.com/flynt-theme/flynt.nvim" },
    { name: "Zed",          cat: "Editor",   sub: "Extensions · v2.0",          url: "https://github.com/flynt-theme/flynt-zed" },
    { name: "Helix",        cat: "Editor",   sub: "Built-in · TOML",            url: "https://github.com/flynt-theme/flynt-helix" },
    { name: "Sublime Text", cat: "Editor",   sub: "Color Scheme · Dark/Light",  url: "https://github.com/flynt-theme/flynt-sublime" },
    { name: "Ghostty",      cat: "Terminal", sub: "macOS & Linux",              url: "https://github.com/flynt-theme/flynt-ghostty" },
    { name: "Kitty",        cat: "Terminal", sub: "kitten themes · Dark/Light", url: "https://github.com/flynt-theme/flynt-kitty" },
    { name: "WezTerm",      cat: "Terminal", sub: "TOML · Dark/Light",          url: "https://github.com/flynt-theme/flynt-wezterm" },
    { name: "Alacritty",    cat: "Terminal", sub: "TOML · Dark/Light",          url: "https://github.com/flynt-theme/flynt-alacritty" },
    { name: "iTerm2",       cat: "Terminal", sub: "macOS · .itermcolors",       url: "https://github.com/flynt-theme/flynt-iterm2" },
    { name: "Warp",         cat: "Terminal", sub: "YAML · Dark/Light",          url: "https://github.com/flynt-theme/flynt-warp" },
    { name: "tmux",         cat: "CLI",      sub: "TPM · Dark/Light",           url: "https://github.com/flynt-theme/flynt-tmux" },
    { name: "Zellij",       cat: "CLI",      sub: "KDL · Dark/Light",           url: "https://github.com/flynt-theme/flynt-zellij" },
    { name: "Yazi",         cat: "CLI",      sub: "ya pkg · Dark/Light",        url: "https://github.com/flynt-theme/flynt-yazi" },
    { name: "fish",         cat: "CLI",      sub: "Fisher · Dark/Light",        url: "https://github.com/flynt-theme/flynt-fish" },
    { name: "Obsidian",     cat: "Notes",    sub: "Community · v2.0",           url: "https://github.com/flynt-theme/flynt-obsidian" },
    { name: "Tailwind CSS", cat: "Web",      sub: "v4 @theme · shadcn/ui",      kw: "css shadcn", url: "https://github.com/flynt-theme/flynt-tailwind" },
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

async function copy(val) {
    const toast = document.getElementById("toast");
    try {
        await navigator.clipboard.writeText(val);
        toast.textContent = "Copied " + val;
    } catch {
        window.prompt("Copy this value", val);
        return;
    }
    toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove("show"), 1400);
}

// ── 23-Language Editor Preview ───────────────────────────────────────────────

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
    { id: "ts", label: "TypeScript", file: "split_bill.ts", active: 9, lines: [
        cmt("// Itemizing a $14.37 check for the friend who 'only had two fries'"),
        `${kw("import")} ${p("{")} ${ns("venmo")} ${p("}")} ${kw("from")} ${str('"./friendships"')}${p(";")}`,
        "",
        `${kw("type")} ${cls("BiteCount")} ${op("=")} ${num("0")} ${op("|")} ${num("1")} ${op("|")} ${num("2")} ${op("|")} ${str('"just a nibble"')}${p(";")}`,
        `${kw("interface")} ${cls("Order")} ${p("{")} ${prop("who")}${p(":")} ${ty("string")}${p(";")} ${prop("subtotal")}${p(":")} ${ty("number")}${p(";")} ${prop("friesTaken")}${p(":")} ${cls("BiteCount")}${p("; }")}`,
        "",
        dec("@petty"),
        `${kw("export class")} ${cls("BillSplitter")} ${p("{")}`,
        `  ${fn("charge")}${p("(")}${v("o")}${p(":")} ${cls("Order")}${p("):")} ${ty("number")} ${p("{")}`,
        `    ${kw("const")} ${v("fryTax")} ${op("=")} ${v("o")}${p(".")}${prop("friesTaken")} ${op("===")} ${num("0")} ${op("?")} ${num("0")} ${op(":")} ${num("3.50")}${p(";")}`,
        `    ${kw("const")} ${v("total")} ${op("=")} ${cls("Number")}${p("((")}${v("o")}${p(".")}${prop("subtotal")} ${op("+")} ${v("fryTax")}${p(").")}${fn("toFixed")}${p("(")}${num("2")}${p("));")}`,
        `    ${ns("venmo")}${p(".")}${fn("request")}${p("(")}${v("o")}${p(".")}${prop("who")}${p(",")} ${v("total")}${p(",")} ${str('"fries + emotional damages')}${esc("\\n")}${str('"')}${p(");")}`,
        `    ${kw("return")} ${v("total")}${p(";")}`,
        `  ${p("}")}`,
        p("}"),
    ]},
    { id: "js", label: "JavaScript", file: "texting.js", active: 7, lines: [
        cmt("// Reading way too much into a 2-word text message"),
        `${kw("import")} ${op("*")} ${kw("as")} ${ns("coping")} ${kw("from")} ${str('"./delusion.js"')}${p(";")}`,
        `${kw("const")} ${v("DRY_REPLY")} ${op("=")} ${esc("/^(k|ok|lol|nice|haha)\\.?$/i")}${p(";")}`,
        "",
        `${kw("export function")} ${fn("didTheyLikeMe")}${p("(")}${v("msg")}${p(",")} ${v("sentAt")}${p(") {")}`,
        `  ${kw("const")} ${v("hoursAgo")} ${op("=")} ${p("(")}${cls("Date")}${p(".")}${fn("now")}${p("()")} ${op("-")} ${v("sentAt")}${p(")")} ${op("/")} ${num("3600000")}${p(";")}`,
        `  ${kw("if")} ${p("(")}${v("msg")} ${op("===")} ${str('"seen"')} ${op("&amp;&amp;")} ${v("hoursAgo")} ${op("&gt;")} ${num("72")}${p(") {")}`,
        `    ${kw("return")} ${ns("coping")}${p(".")}${fn("excuse")}${p("(")}${str('"maybe their phone fell in a lake"')}${p(");")}`,
        `  ${p("}")}`,
        `  ${kw("if")} ${p("(")}${v("DRY_REPLY")}${p(".")}${fn("test")}${p("(")}${v("msg")}${p(")) {")}`,
        `    ${kw("return")} ${str('"probably just busy (definitely not coping)"')}${p(";")}`,
        `  ${p("}")}`,
        `  ${kw("return")} ${v("msg")}${p(".")}${prop("length")} ${op("&gt;")} ${num("12")} ${op("?")} ${str('"we are so back"')} ${op(":")} ${str('"it is over"')}${p(";")}`,
        p("}"),
    ]},
    { id: "py", label: "Python", file: "bedtime.py", active: 8, lines: [
        cmt("# Automated intervention for 3am rabbit holes"),
        `${kw("from")} ${ns("datetime")} ${kw("import")} ${cls("datetime")}`,
        `${kw("from")} ${ns("functools")} ${kw("import")} ${fn("lru_cache")}`,
        `${kw("import")} ${ns("sys")}`,
        "",
        dec("@lru_cache"),
        `${kw("def")} ${fn("check_life_choices")}${p("(")}${v("open_tabs")}${p(":")} ${ty("int")}${p(")")} ${op("-&gt;")} ${ty("str")}${p(":")}`,
        `    ${v("hour")} ${op("=")} ${cls("datetime")}${p(".")}${fn("now")}${p("().")}${prop("hour")}`,
        `    ${kw("if")} ${num("2")} ${op("&lt;=")} ${v("hour")} ${op("&lt;")} ${num("5")}${p(":")}`,
        `        ${fn("print")}${p("(")}${str('"nobody needs to know how Byzantine aqueducts work at 3am')}${esc("\\n")}${str('"')}${p(")")}`,
        `        ${ns("sys")}${p(".")}${fn("exit")}${p("(")}${num("1")}${p(")")}`,
        `    ${kw("if")} ${v("open_tabs")} ${op("&gt;")} ${num("40")}${p(":")}`,
        `        ${kw("return")} ${str('"you are never reading those articles"')}`,
        `    ${kw("return")} ${str('"carry on"')}`,
    ]},
    { id: "rs", label: "Rust", file: "hot_pocket.rs", active: 10, lines: [
        cmt("// Physically accurate microwave thermodynamics"),
        `${kw("use")} ${ns("std")}${p("::")}${ns("time")}${p("::")}${cls("Duration")}${p(";")}`,
        "",
        dec("#[derive(Debug, Clone)]"),
        `${kw("pub struct")} ${cls("HotPocket")} ${p("{")}`,
        `    ${prop("crust_c")}${p(":")} ${ty("f32")}${p(",")} ${prop("center_c")}${p(":")} ${ty("f32")}${p(",")}`,
        p("}"),
        "",
        `${kw("impl")} ${cls("HotPocket")} ${p("{")}`,
        `    ${kw("pub fn")} ${fn("microwave")}${p("(")}${v("t")}${p(":")} ${cls("Duration")}${p(")")} ${op("-&gt;")} ${cls("Self")} ${p("{")}`,
        `        ${cls("Self")} ${p("{")} ${prop("crust_c")}${p(":")} ${num("190.0")} ${op("+")} ${v("t")}${p(".")}${fn("as_secs_f32")}${p("(),")} ${prop("center_c")}${p(":")} ${op("-")}${num("4.0")} ${p("}")}`,
        `    ${p("}")}`,
        `    ${kw("pub fn")} ${fn("eat")}${p("(")}${v("self")}${p(")")} ${p("{")} ${cmt("// takes ownership: you cannot un-burn your tongue")}`,
        `        ${fn("println!")}${p("(")}${str('"outer: ')}${esc("{}")}${str('C, core: ')}${esc("{}")}${str('C (regret)"')}${p(",")} ${v("self")}${p(".")}${prop("crust_c")}${p(",")} ${v("self")}${p(".")}${prop("center_c")}${p(");")}`,
        `    ${p("}")}`,
        p("}"),
    ]},
    { id: "blood", label: "Blood", file: "grocery.blood", active: 11, lines: [
        cmt("// Installed Blood 10 minutes ago, already rewrote my grocery list"),
        `${kw("namespace")} ${ns("errands")}`,
        "",
        `${kw("pub struct")} ${cls("GroceryList")} ${p("{")}`,
        `    ${prop("items")}${p(":")} ${ty("u64")} ${op("=")} ${num("4")}`,
        `    ${prop("build_ms")}${p(":")} ${ty("u64")} ${op("=")} ${num("180")}`,
        p("}"),
        "",
        `${kw("pub fn")} ${cls("GroceryList")}${p(".")}${fn("share")}${p("(")}${v("list")}${p(":")} ${cls("GroceryList")}${p(")")} ${op("-&gt;")} ${cls("Result")}${p("&lt;")}${ty("str")}${p(",")} ${cls("FriendError")}${p("&gt;")}`,
        `    ${kw("needs")} ${p("{")} ${ns("groupchat")}${p(".")}${cls("UnsolicitedFlex")} ${p("}")}`,
        p("{"),
        `    ${kw("let")} ${v("note")} ${op("=")} ${str('"eggs, milk, bread (written in blood btw)')}${esc("\\n")}${str('"')}`,
        `    ${ns("groupchat")}${p(".")}${cls("UnsolicitedFlex")}${p(".")}${fn("send")}${p("(")}${v("note")}${p(")")}${op("?")}`,
        `    ${cls("Ok")}${p("(")}${v("note")}${p(")")}`,
        p("}"),
    ]},
    { id: "rattle", label: "Rattle", file: "one_more.rtl", active: 7, lines: [
        cmt("// Formally proving 'just one more episode' terminates before 2am"),
        `${kw("use")} ${ns("sleep")}${p("::")}${ns("specs")}${p(";")}`,
        "",
        `${kw("pub struct")} ${cls("Night")} ${p("{")} ${prop("hour")}${p(":")} ${ty("u8")}${p(",")} ${prop("cliffhanger")}${p(":")} ${ty("bool")} ${p("}")}`,
        "",
        `${dec("#[total]")}`,
        `${kw("pub fn")} ${fn("watch_next")}${p("(")}${v("n")}${p(":")} ${cls("Night")}${p(")")} ${op("-&gt;")} ${ty("u8")}`,
        `    ${kw("requires")} ${p("{")} ${v("n")}${p(".")}${prop("hour")} ${op("&lt;")} ${num("2")} ${op("&amp;&amp;")} ${op("!")}${v("n")}${p(".")}${prop("cliffhanger")} ${p("}")}`,
        `    ${kw("ensures")}  ${p("{")} ${ns("specs")}${p(".")}${cls("FunctionalTomorrow")} ${v("result")}${p(".")}${prop("now")} ${p("}")}`,
        p("{"),
        `    ${cmt("// Bypassing the proof assistant because the intro is skippable")}`,
        `    ${fn("log")}${p("(")}${str('"skipping intro')}${esc("\\n")}${str('"')}${p(");")}`,
        `    ${kw("unsafe")} ${p("{")} ${v("n")}${p(".")}${prop("hour")} ${op("+")} ${num("1")} ${p("}")}`,
        p("}"),
    ]},
    { id: "clj", label: "Clojure", file: "dinner.clj", active: 9, lines: [
        cmt(";; Pure functional approach to staring into an empty fridge"),
        `${p("(")}${kw("ns")} ${ns("kitchen.denial")}`,
        `  ${p("(")}${prop(":require")} ${p("[")}${ns("clojure.string")} ${prop(":as")} ${ns("str")}${p("]))")}`,
        "",
        `${p("(")}${kw("def")} ${v("edible?")} ${esc('#"^(leftovers|cheese|sad-lettuce)$"')}${p(")")}`,
        "",
        `${p("(")}${kw("defn")} ${fn("check-fridge")} ${p("[")}${v("state")}${p("]")}`,
        `  ${p("(")}${fn("update")} ${v("state")} ${prop(":standards")} ${op("-")} ${num("1")}${p("))")}`,
        "",
        `${p("(")}${kw("defn")} ${fn("decide-dinner")} ${p("[")}${v("me")}${p("]")}`,
        `  ${p("(")}${op("-&gt;")} ${v("me")}`,
        `      ${p("(")}${fn("check-fridge")}${p(")")}`,
        `      ${p("(")}${fn("check-fridge")}${p(")")} ${cmt(";; maybe food spawned in the last 4 minutes")}`,
        `      ${p("(")}${fn("assoc")} ${prop(":dinner")} ${str('"cereal over the sink"')}${p(")))")}`,
    ]},
    { id: "go", label: "Go", file: "reply.go", active: 7, lines: [
        cmt("// Answering a text from a friend you actually like"),
        `${kw("package")} ${ns("social")}`,
        "",
        `${kw("import")} ${str('"fmt"')}`,
        "",
        `${kw("func")} ${fn("ReplyToFriend")}${p("(")}${v("p")} ${op("*")}${cls("Phone")}${p(")")} ${ty("error")} ${p("{")}`,
        `    ${kw("if")} ${v("err")} ${op(":=")} ${v("p")}${p(".")}${fn("ReadMessage")}${p("();")} ${v("err")} ${op("!=")} ${v("nil")} ${p("{")} ${kw("return")} ${v("err")} ${p("}")}`,
        `    ${kw("if")} ${v("err")} ${op(":=")} ${v("p")}${p(".")}${fn("ReplyInHead")}${p("(")}${str('"omg so down!"')}${p(");")} ${v("err")} ${op("!=")} ${v("nil")} ${p("{")} ${kw("return")} ${v("err")} ${p("}")}`,
        `    ${kw("if")} ${v("err")} ${op(":=")} ${v("p")}${p(".")}${fn("LockScreen")}${p("();")} ${v("err")} ${op("!=")} ${v("nil")} ${p("{")} ${kw("return")} ${v("err")} ${p("}")}`,
        `    ${ns("fmt")}${p(".")}${fn("Printf")}${p("(")}${str('"remembered ')}${esc("%d")}${str(' weeks later')}${esc("\\n")}${str('"')}${p(",")} ${num("3")}${p(")")}`,
        `    ${kw("return")} ${v("nil")}`,
        p("}"),
    ]},
    { id: "java", label: "Java", file: "ToasterService.java", active: 8, lines: [
        cmt("// Two-slice toaster, architected for future horizontal scaling"),
        `${kw("package")} ${ns("com.appliance.breakfast.toast")}${p(";")}`,
        "",
        `${kw("public final class")} ${cls("BreadBrowningOrchestratorImpl")} ${p("{")}`,
        `    ${kw("private static final")} ${ty("int")} ${v("DIAL_SETTING")} ${op("=")} ${num("4")}${p(";")} ${cmt("// 3 is raw, 4 is charcoal")}`,
        "",
        `    ${dec("@Override")}`,
        `    ${kw("public")} ${cls("ToastOutcomeDTO")} ${fn("executeToastingWorkflow")}${p("(")}${cls("BreadSliceRequest")} ${v("req")}${p(") {")}`,
        `        ${kw("return new")} ${cls("ToastOutcomeDTOBuilder")}${p("()")}`,
        `            ${p(".")}${fn("withDial")}${p("(")}${v("DIAL_SETTING")}${p(")")}`,
        `            ${p(".")}${fn("withSmokeAlarmTriggered")}${p("(")}${v("true")}${p(")")}`,
        `            ${p(".")}${fn("withExcuse")}${p("(")}${ty("String")}${p(".")}${fn("format")}${p("(")}${str('"I like it crispy (dial ')}${esc("%d")}${str(')')}${esc("\\n")}${str('"')}${p(",")} ${v("DIAL_SETTING")}${p("))")}`,
        `            ${p(".")}${fn("build")}${p("();")}`,
        `    ${p("}")}`,
        p("}"),
    ]},
    { id: "c", label: "C", file: "fridge.c", active: 8, lines: [
        cmt("/* Shared apartment refrigerator memory model */"),
        `${dec("#include")} ${str("&lt;stdio.h&gt;")}`,
        `${dec("#include")} ${str("&lt;string.h&gt;")}`,
        "",
        `${kw("typedef struct")} ${p("{")} ${ty("char")} ${prop("item")}${p("[")}${num("32")}${p("]; }")} ${cls("Shelf")}${p(";")}`,
        "",
        `${ty("int")} ${fn("main")}${p("(")}${ty("void")}${p(") {")}`,
        `    ${cls("Shelf")} ${v("mine")} ${op("=")} ${p("{")} ${str('"oat milk"')} ${p("};")}`,
        `    ${cls("Shelf")} ${v("roommate")} ${op("=")} ${p("{")} ${str('"pad thai (DO NOT EAT)"')} ${p("};")}`,
        `    ${cmt("/* Undefined behavior if roommate walks in before line 11 */")}`,
        `    ${fn("memcpy")}${p("(")}${v("mine")}${p(".")}${prop("item")}${p(",")} ${v("roommate")}${p(".")}${prop("item")}${p(",")} ${num("8")}${p(");")}`,
        `    ${fn("printf")}${p("(")}${str('"dinner: ')}${esc("%s\\n")}${str('"')}${p(",")} ${v("mine")}${p(".")}${prop("item")}${p(");")}`,
        `    ${kw("return")} ${num("0")}${p(";")}`,
        p("}"),
    ]},
    { id: "cpp", label: "C++", file: "ikea.hpp", active: 6, lines: [
        cmt("// Compile-time model of assembling a Billy bookshelf"),
        `${dec("#pragma once")}`,
        `${dec("#include")} ${str("&lt;cstddef&gt;")}`,
        "",
        `${kw("namespace")} ${ns("furniture")} ${p("{")}`,
        `${kw("template")} ${p("&lt;")}${kw("typename")} ${cls("Shelf")}${p(",")} ${ty("size_t")} ${v("SpareDowels")} ${op("=")} ${num("3")}${p("&gt;")}`,
        `${kw("constexpr")} ${ty("bool")} ${fn("is_structurally_sound")}${p("()")} ${kw("noexcept")} ${p("{")}`,
        `    ${kw("static_assert")}${p("(")}${v("SpareDowels")} ${op("&gt;")} ${num("0")}${p(",")} ${str('"impossible, you always have spare parts')}${esc("\\n")}${str('"')}${p(");")}`,
        `    ${kw("return")} ${v("SpareDowels")} ${op("&lt;")} ${num("7")}${p(";")} ${cmt("// 7+ means you skipped page 12")}`,
        p("}"),
        p("}"),
    ]},
    { id: "cs", label: "C#", file: "AlarmClock.cs", active: 8, lines: [
        cmt("// The morning snooze loop that has defeated every human since 1956"),
        `${kw("namespace")} ${ns("Morning.Denial")}${p(";")}`,
        "",
        `${dec('[Obsolete("Has never worked once")]')}`,
        `${kw("public sealed class")} ${cls("AlarmClock")}`,
        p("{"),
        `    ${kw("private const")} ${ty("int")} ${v("FiveMoreMinutes")} ${op("=")} ${num("47")}${p(";")}`,
        "",
        `    ${kw("public async")} ${cls("Task")} ${fn("WakeUpAsync")}${p("(")}${ty("bool")} ${v("isWeekday")}${p(")")}`,
        `    ${p("{")}`,
        `        ${kw("await")} ${cls("Task")}${p(".")}${fn("Delay")}${p("(")}${cls("TimeSpan")}${p(".")}${fn("FromMinutes")}${p("(")}${v("FiveMoreMinutes")}${p("));")}`,
        `        ${kw("if")} ${p("(")}${v("isWeekday")}${p(")")} ${cls("Console")}${p(".")}${fn("Write")}${p("(")}${str('"oh no')}${esc("\\n")}${str('"')}${p(");")}`,
        `    ${p("}")}`,
        p("}"),
    ]},
    { id: "swift", label: "Swift", file: "airdrop.swift", active: 7, lines: [
        cmt("// Public transit AirDrop roulette"),
        `${kw("import")} ${ns("Foundation")}`,
        "",
        dec("@MainActor"),
        `${kw("func")} ${fn("sendMemeToFriend")}${p("(")}${v("nearby")}${p(": [")}${cls("Device")}${p("],")} ${v("meme")}${p(":")} ${cls("Image")}${p(")")} ${op("-&gt;")} ${ty("Int")} ${p("{")}`,
        `    ${kw("guard let")} ${v("target")} ${op("=")} ${v("nearby")}${p(".")}${prop("first")} ${kw("else")} ${p("{")} ${kw("return")} ${num("0")} ${p("}")}`,
        `    ${v("target")}${p(".")}${fn("airdrop")}${p("(")}${v("meme")}${p(")")}`,
        `    ${kw("if")} ${v("target")}${p(".")}${prop("name")} ${op("==")} ${str('"Karen')}${esc("\\'")}${str('s iPhone"')} ${p("{")}`,
        `        ${fn("stareAtFloor")}${p("(")}${prop("until")}${p(":")} ${p(".")}${prop("nextStop")}${p(")")}`,
        `    ${p("}")}`,
        `    ${kw("return")} ${num("1")}`,
        p("}"),
    ]},
    { id: "kt", label: "Kotlin", file: "GroupChat.kt", active: 6, lines: [
        cmt("// Resolving weekend plans in an adult group chat"),
        `${kw("package")} ${ns("social.plans")}`,
        "",
        `${dec('@Deprecated("Never actually happens")')}`,
        `${kw("fun")} ${fn("confirmHangout")}${p("(")}${v("chat")}${p(":")} ${cls("GroupChat")}${op("?")}${p(",")} ${v("retries")}${p(":")} ${ty("Int")} ${op("=")} ${num("4")}${p("):")} ${ty("String")} ${op("=")}`,
        `    ${v("chat")}${op("?.")}${prop("proposedDate")}`,
        `        ${op("?.")}${prop("everyoneFree")}`,
        `        ${op("?.")}${prop("restaurantPicked")}`,
        `        ${op("?.")}${fn("bookTable")}${p("(")}${v("retries")}${p(")")}`,
        `        ${op("?:")} ${str('"omg we definitely need to catch up soon!!')}${esc("\\n")}${str('"')}`,
    ]},
    { id: "rb", label: "Ruby", file: "horoscope.rb", active: 6, lines: [
        cmt("# Vague enough to apply to literally anyone on Earth"),
        `${kw("module")} ${ns("Cosmos")}`,
        `  ${kw("class")} ${cls("Astrologer")}`,
        `    ${kw("def")} ${fn("method_missing")}${p("(")}${v("sign")}${p(",")} ${op("*")}${v("_args")}${p(")")}`,
        `      ${v("days")} ${op("=")} ${fn("rand")}${p("(")}${num("2")}${op("..")}${num("6")}${p(")")}`,
        `      ${v("vibe")} ${op("=")} ${p("[")}${str('"an unexpected text"')}${p(",")} ${str('"a minor inconvenience"')}${p("].")}${fn("sample")}`,
        `      ${fn("puts")} ${str('"')}${esc("#{")}${v("sign")}${p(".")}${fn("capitalize")}${esc("}")}${str(': ')}${esc("#{")}${v("vibe")}${esc("}")}${str(' in ')}${esc("#{")}${v("days")}${esc("}")}${str(' days."')}`,
        `    ${kw("end")}`,
        "",
        `    ${kw("def")} ${fn("respond_to_missing?")}${p("(")}${v("_")}${p(",")} ${v("_")}${op("=")}${v("false")}${p(")")}`,
        `      ${v("true")}`,
        `    ${kw("end")}`,
        `  ${kw("end")}`,
        kw("end"),
    ]},
    { id: "php", label: "PHP", file: "guestbook.php", active: 8, lines: [
        cmt("// Written in 2004, somehow still runs a $40M logistics company"),
        `${dec("&lt;?php")}`,
        `${kw("namespace")} ${ns("Legacy\\Billing")}${p(";")}`,
        "",
        `${kw("final class")} ${cls("Guestbook")} ${p("{")}`,
        `    ${kw("public static function")} ${fn("recordVisit")}${p("(")}${ty("string")} ${v("$file")}${p("):")} ${ty("int")} ${p("{")}`,
        `        ${v("$hits")} ${op("=")} ${p("(")}${ty("int")}${p(")")} ${fn("file_get_contents")}${p("(")}${v("$file")}${p(")")} ${op("+")} ${num("1")}${p(";")}`,
        `        ${fn("file_put_contents")}${p("(")}${v("$file")}${p(",")} ${p("(")}${ty("string")}${p(")")} ${v("$hits")}${p(");")}`,
        `        ${cmt("// Do NOT delete. Payroll breaks and nobody knows why.")}`,
        `        ${kw("echo")} ${str('"Visitor #')}${esc("{")}${v("$hits")}${esc("}")}${str('! Sign my guestbook!')}${esc("\\n")}${str('"')}${p(";")}`,
        `        ${kw("return")} ${v("$hits")}${p(";")}`,
        `    ${p("}")}`,
        p("}"),
    ]},
    { id: "html", label: "HTML", file: "unsubscribe.html", active: 7, lines: [
        cmt("&lt;!-- Completely normal, non-manipulative unsubscribe modal --&gt;"),
        `${p("&lt;")}${cls("dialog")} ${prop("open")} ${prop("class")}${op("=")}${str('"retention-modal"')}${p("&gt;")}`,
        `  ${p("&lt;")}${cls("h2")}${p("&gt;")}${v("Are you sure you want to leave?")}${p("&lt;/")}${cls("h2")}${p("&gt;")}`,
        `  ${p("&lt;")}${cls("button")} ${prop("class")}${op("=")}${str('"btn-huge-green"')}${p("&gt;")}`,
        `    ${v("Yes! Keep sending 14 emails a day")}`,
        `  ${p("&lt;/")}${cls("button")}${p("&gt;")}`,
        `  ${p("&lt;")}${cls("a")} ${prop("href")}${op("=")}${str('"/bye"')} ${prop("class")}${op("=")}${str('"tiny-low-contrast"')}${p("&gt;")}`,
        `    ${v("No thanks, I hate saving money ")}${esc("&amp;amp;")}${v(" joy")}`,
        `  ${p("&lt;/")}${cls("a")}${p("&gt;")}`,
        `${p("&lt;/")}${cls("dialog")}${p("&gt;")}`,
    ]},
    { id: "css", label: "CSS", file: "cookie_banner.css", active: 7, lines: [
        cmt("/* Totally fair and balanced cookie preferences UI */"),
        `${dec("@layer")} ${ns("consent")} ${p("{")}`,
        `  ${cls(".accept-all")} ${p("{")}`,
        `    ${prop("padding")}${p(":")} ${num("22px")} ${num("56px")}${p(";")}`,
        `    ${prop("font-size")}${p(":")} ${fn("clamp")}${p("(")}${num("18px")}${p(",")} ${num("2vw")}${p(",")} ${num("22px")}${p(");")}`,
        `  ${p("}")}`,
        `  ${cls(".decline-cookies")}${p("::")}${prop("after")} ${p("{")}`,
        `    ${prop("content")}${p(":")} ${str('" (not recommended)"')}${p(";")}`,
        `    ${prop("font-size")}${p(":")} ${num("9px")}${p(";")} ${prop("opacity")}${p(":")} ${num("0.28")}${p(";")} ${prop("cursor")}${p(":")} ${v("not-allowed")}${p(";")}`,
        `  ${p("}")}`,
        p("}"),
    ]},
    { id: "sql", label: "SQL", file: "wrapped.sql", active: 5, lines: [
        cmt("-- Curating my year-end music stats so I look cool"),
        `${kw("SELECT")}`,
        `    ${prop("artist")}${p(",")}`,
        `    ${fn("CAST")}${p("(")}${fn("count")}${p("(")}${op("*")}${p(")")} ${kw("AS")} ${ty("INTEGER")}${p(")")} ${kw("AS")} ${prop("plays")}`,
        `${kw("FROM")} ${ns("music")}${p(".")}${cls("listening_history")}`,
        `${kw("WHERE")} ${prop("played_at")} ${op("&gt;=")} ${str("'2026-01-01'")}`,
        `  ${kw("AND")} ${prop("artist")} ${kw("NOT IN")} ${p("(")}${str("'Rain Sounds 10 Hours'")}${p(",")} ${str("'Brown Noise HQ'")}${p(")")}`,
        `${kw("GROUP BY")} ${prop("artist")} ${kw("ORDER BY")} ${prop("plays")} ${kw("DESC")} ${kw("LIMIT")} ${num("5")}${p(";")}`,
    ]},
    { id: "json", label: "JSON", file: "smart_fridge.json", active: 5, lines: [
        p("{"),
        `  ${prop('"model"')}${p(":")} ${str('"FrostMaster Pro 9000"')}${p(",")}`,
        `  ${prop('"firmware"')}${p(":")} ${str('"4.19.2-lts"')}${p(",")}`,
        `  ${prop('"wifiRequiredForCold"')}${p(":")} ${v("true")}${p(",")}`,
        `  ${prop('"icePlusMonthlyUsd"')}${p(":")} ${num("9.99")}${p(",")}`,
        `  ${prop('"iceDispenserUnlocked"')}${p(":")} ${v("false")}${p(",")}`,
        `  ${prop('"doorScreenAds"')}${p(":")} ${v("true")}${p(",")}`,
        `  ${prop('"banner"')}${p(":")} ${str('"Tap ')}${esc('\\"')}${str("Subscribe")}${esc('\\"')}${str(' for crushed ice"')}`,
        p("}"),
    ]},
    { id: "yaml", label: "YAML", file: "smart_home.yaml", active: 6, lines: [
        cmt("# Replaced a $2 wall switch with 4 services and a Raspberry Pi"),
        `${prop("alias")}${p(":")} ${str("Turn on bathroom light")}`,
        `${prop("trigger")}${p(":")}`,
        `  ${p("-")} ${prop("platform")}${p(":")} ${str("mqtt")}`,
        `    ${prop("topic")}${p(":")} ${str("zigbee2mqtt/bathroom/motion")}`,
        `${prop("action")}${p(":")}`,
        `  ${p("-")} ${prop("service")}${p(":")} ${str("light.turn_on")}`,
        `    ${prop("timeout_sec")}${p(":")} ${num("12")}`,
        `    ${prop("notify")}${p(":")} ${str('"lights failed')}${esc("\\n")}${str('use phone flashlight"')}`,
    ]},
    { id: "sh", label: "Bash", file: "aliases.sh", active: 6, lines: [
        cmt("# 10 years of typing mistakes encoded as permanent infrastructure"),
        `${v("YEARS")}${op("=")}${num("10")}`,
        `${kw("alias")} ${v("gti")}${op("=")}${str('"git"')}`,
        `${kw("alias")} ${v("igt")}${op("=")}${str('"git"')}`,
        `${kw("alias")} ${v("gut")}${op("=")}${str('"git"')}`,
        `${kw("alias")} ${v("cd..")}${op("=")}${str('"cd .."')}`,
        `${kw("alias")} ${v("please")}${op("=")}${str('"sudo !!"')}`,
        `${fn("printf")} ${str('"')}${esc("%d")}${str(' years of muscle memory will not change today')}${esc("\\n")}${str('"')} ${str('"$YEARS"')}`,
    ]},
    { id: "md", label: "Markdown", file: "README.md", active: 5, lines: [
        `${p("#")} ${p("quick-notes")}`,
        "",
        `${v("Built in a weekend.")} <span style="color:var(--tx-2);font-weight:600">**Abandoned on Monday.**</span>`,
        `${v("Currently")} ${c("tx-3", "*in maintenance mode (I forgot how it works)*", true)}${p(".")}`,
        "",
        `${p("##")} ${p("Roadmap")}`,
        `${c("amber", "-")} ${p("[x]")} ${v("Works on my laptop via")} ${cls("`npm run vibe`")}`,
        `${c("amber", "-")} ${p("[ ]")} ${c("clay", "[[Documentation]]")} ${cmt("[^1]")}`,
        "",
        `${cmt("&gt; Pull requests welcome (I will leave them open for 11 months).")}`,
        "",
        `${v("License:")} ${c("teal", "[MIT]")}${p("(")}${str("https://opensource.org/licenses/MIT")}${p(")")}`,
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
        .map((line, i) => {
            const number = `<span class="ln" aria-hidden="true">${i + 1}</span>`;
            return `<span class="line ${i === item.active ? "active-ln" : ""}">${number}${line || " "}</span>`;
        })
        .join("");
}

// ── Palette Rendering ────────────────────────────────────────────────────────

function makeCard(name, hex) {
    const val = formatVal(name, hex);
    return `<button type="button" class="sw-card" data-copy="${val}" title="Copy ${val}">
        <span class="sw-chip" style="background:${hex}"></span>
        <span class="sw-top">${name}</span>
        <span class="sw-val">${val}</span>
    </button>`;
}

function renderPalette() {
    const ribbon = document.getElementById("ribbon");
    if (ribbon) {
        ribbon.innerHTML = ACCENT_ORDER.map((name) => {
            const hex = primary(name);
            const val = formatVal(name, hex);
            return `<button type="button" style="background:${hex}"
                aria-label="Copy ${name} ${val}" title="${name}: ${val}" data-copy="${val}"></button>`;
        }).join("");
    }
    const b = base();
    document.getElementById("base-bg").innerHTML = ["bg", "bg-2", "bg-3", "bg-4", "bg-5"]
        .map((k) => makeCard(k, b[k])).join("");
    document.getElementById("base-tx").innerHTML = ["tx", "tx-2", "tx-3", "tx-4", "tx-5"]
        .map((k) => makeCard(k, b[k])).join("");
    document.getElementById("accent-grid").innerHTML = ACCENT_ORDER
        .map((name) => makeCard(name, primary(name))).join("");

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
            const token = `${name}-${sh}`;
            m += `<button class="${cls}" style="background:${hex}" title="${token}: ${val}"
                aria-label="Copy ${token} ${val}" data-copy="${val}" data-name="${token}" data-hex="${hex}"
                tabindex="${idx === 0 ? 0 : -1}"></button>`;
        });
    }
    const grid = document.getElementById("shade-grid");
    grid.innerHTML = m;

    const meta = document.getElementById("matrix-meta");
    const inspect = (name, value, hex) => {
        meta.innerHTML = `<span class="matrix-meta-left">
            <span class="matrix-meta-dot" style="background:${hex}"></span>
            <span class="matrix-meta-tok">${name}</span>
            <span class="matrix-meta-val">${value}</span>
        </span><span class="matrix-meta-hint">← → to explore · Enter to copy</span>`;
    };
    const reset = () => inspect("Primary shade", pri, "var(--amber)");
    reset();
    grid.querySelectorAll(".m-cell").forEach((cell, index, cells) => {
        cell.onmouseenter = () => inspect(cell.dataset.name, cell.dataset.copy, cell.dataset.hex);
        cell.onfocus = () => {
            const start = index - index % P.shades.length;
            for (let i = start; i < start + P.shades.length; i++) {
                cells[i].tabIndex = i === index ? 0 : -1;
            }
            inspect(cell.dataset.name, cell.dataset.copy, cell.dataset.hex);
        };
        cell.onblur = reset;
        cell.onkeydown = (event) => {
            const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
            if (!step) return;
            event.preventDefault();
            const next = step < 0 ? cell.previousElementSibling : cell.nextElementSibling;
            if (!next?.matches(".m-cell")) return;
            next.focus();
        };
    });
    grid.onmouseleave = reset;
}

document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-copy]");
    if (target) copy(target.dataset.copy);
});

// ── Ports ────────────────────────────────────────────────────────────────────

function renderPorts() {
    const list = PORTS.filter((p) =>
        (portCat === "all" || p.cat === portCat) &&
        (`${p.name} ${p.cat} ${p.sub} ${p.kw || ""}`.toLowerCase().includes(portQuery))
    );
    document.getElementById("port-status").textContent = list.length
        ? ""
        : "No matching ports. Try another app name or category.";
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
                <td><button class="token-cell" title="Copy ${hex}" data-copy="${hex}">
                    <span class="dot" style="background:${hex}"></span><code>${r.token}</code></button></td>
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
            <td><button class="token-cell" title="Copy ${hex}" data-copy="${hex}">
                    <span class="dot" style="background:${hex}"></span><code>${label}</code></button></td>
            <td class="ansi-hex"><button data-copy="${hex}">${hex}</button></td>
        </tr>`;
    }).join("");
    document.getElementById("t-terminal").innerHTML =
        `<thead><tr><th>#</th><th>Name</th><th>Token</th><th>Hex</th></tr></thead><tbody>${termRows}</tbody>`;
}

// ── Theme & Init ─────────────────────────────────────────────────────────────

function selectButton(button) {
    for (const sibling of button.parentElement.children) {
        sibling.setAttribute("aria-pressed", sibling === button);
    }
}

function setTheme(t) {
    theme = t;
    document.documentElement.dataset.theme = theme;
    selectButton(document.getElementById("mode-" + theme));
    if (accents.amber) {
        renderPalette();
        renderGuide();
    }
}

async function init() {
    document.getElementById("browse-ports-btn").textContent = `Browse ${PORTS.length} ports ↓`;
    initLangSelect();
    renderEditor();
    renderPorts();
    setTheme(theme);
    document.querySelectorAll(".fmt-pills .active").forEach(selectButton);
    try {
        const resp = await fetch("palette.json");
        if (!resp.ok) throw new Error(resp.statusText);
        const palette = await resp.json();
        Object.assign(accents, palette.shades);
    } catch {
        const error = document.getElementById("load-error");
        error.textContent = "The palette and style guide couldn’t load. Reload to try again.";
        error.hidden = false;
        return;
    }
    renderPalette();
    renderGuide();
}

document.querySelectorAll("#fmt-pills button").forEach((b) => {
    b.onclick = () => {
        selectButton(b);
        copyFmt = b.dataset.fmt;
        if (accents.amber) renderPalette();
    };
});

document.querySelectorAll("#cat-pills button").forEach((b) => {
    b.onclick = () => {
        selectButton(b);
        portCat = b.dataset.cat;
        renderPorts();
    };
});

document.getElementById("port-search").addEventListener("input", (e) => {
    portQuery = e.target.value.trim().toLowerCase();
    renderPorts();
});

document.getElementById("strike-cmd").addEventListener("click", () => {
    copy("brew install flynt-theme/tap/strike");
});

document.addEventListener("keydown", (e) => {
    if (e.repeat || e.altKey || e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
    if ((e.key === "d" || e.key === "D") && !e.metaKey && !e.ctrlKey) {
        setTheme(theme === "dark" ? "light" : "dark");
    }
});

init();
