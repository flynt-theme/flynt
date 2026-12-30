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
    { id: "ts", label: "TypeScript", file: "rate_limiter.ts", active: 12, lines: [
        cmt("// Sliding-window rate limiter with burst allowance"),
        `${kw("import")} ${p("{")} ${cls("Clock")}${p(",")} ${ns("metrics")} ${p("}")} ${kw("from")} ${str('"./runtime"')}${p(";")}`,
        "",
        `${kw("export interface")} ${cls("LimitConfig")} ${p("{")}`,
        `  ${kw("readonly")} ${prop("windowMs")}${p(":")} ${ty("number")}${p(";")} ${kw("readonly")} ${prop("maxHits")}${p(":")} ${ty("number")}${p(";")}`,
        p("}"),
        "",
        dec("@sealed"),
        `${kw("export class")} ${cls("RateLimiter")} ${p("{")}`,
        `  ${kw("private readonly")} ${prop("buckets")} ${op("=")} ${kw("new")} ${cls("Map")}${p("&lt;")}${ty("string")}${p(",")} ${ty("number")}${p("[]&gt;();")}`,
        `  ${kw("constructor")}${p("(")}${kw("private")} ${v("cfg")}${p(":")} ${cls("LimitConfig")}${p(",")} ${kw("private")} ${v("clock")}${p(":")} ${cls("Clock")}${p(") {}")}`,
        "",
        `  ${fn("allow")}${p("(")}${v("clientId")}${p(":")} ${ty("string")}${p("):")} ${ty("boolean")} ${p("{")}`,
        `    ${kw("const")} ${v("now")} ${op("=")} ${v("this")}${p(".")}${prop("clock")}${p(".")}${fn("now")}${p("();")}`,
        `    ${kw("const")} ${v("hits")} ${op("=")} ${p("(")}${v("this")}${p(".")}${prop("buckets")}${p(".")}${fn("get")}${p("(")}${v("clientId")}${p(")")} ${op("??")} ${p("[]).")}${fn("filter")}${p("(")}${v("t")} ${op("=&gt;")} ${v("now")} ${op("-")} ${v("t")} ${op("&lt;")} ${v("this")}${p(".")}${prop("cfg")}${p(".")}${prop("windowMs")}${p(");")}`,
        `    ${kw("if")} ${p("(")}${v("hits")}${p(".")}${prop("length")} ${op("&gt;=")} ${v("this")}${p(".")}${prop("cfg")}${p(".")}${prop("maxHits")}${p(") {")} ${ns("metrics")}${p(".")}${fn("inc")}${p("(")}${str('"rate.denied')}${esc("\\n")}${str('"')}${p(");")} ${kw("return")} ${v("false")}${p("; }")}`,
        `    ${v("hits")}${p(".")}${fn("push")}${p("(")}${v("now")}${p(");")} ${v("this")}${p(".")}${prop("buckets")}${p(".")}${fn("set")}${p("(")}${v("clientId")}${p(",")} ${v("hits")}${p(");")} ${kw("return")} ${v("true")}${p(";")}`,
        `  ${p("}")}`,
        p("}"),
    ]},
    { id: "js", label: "JavaScript", file: "retry.js", active: 6, lines: [
        cmt("// Exponential backoff with full jitter for transient network failures"),
        `${kw("const")} ${v("TRANSIENT")} ${op("=")} ${esc("/^(ECONNRESET|ETIMEDOUT|5\\d\\d)$/")}${p(";")}`,
        "",
        `${kw("export async function")} ${fn("withRetry")}${p("(")}${v("task")}${p(",")} ${p("{")} ${v("attempts")} ${op("=")} ${num("4")}${p(",")} ${v("baseMs")} ${op("=")} ${num("120")} ${p("} = {}) {")}`,
        `  ${kw("let")} ${v("lastErr")} ${op("=")} ${v("null")}${p(";")}`,
        `  ${kw("for")} ${p("(")}${kw("let")} ${v("i")} ${op("=")} ${num("0")}${p(";")} ${v("i")} ${op("&lt;")} ${v("attempts")}${p(";")} ${v("i")}${op("++")}${p(") {")}`,
        `    ${kw("try")} ${p("{")}`,
        `      ${kw("return await")} ${fn("task")}${p("(")}${v("i")}${p(");")}`,
        `    ${p("}")} ${kw("catch")} ${p("(")}${v("err")}${p(") {")}`,
        `      ${v("lastErr")} ${op("=")} ${v("err")}${p(";")}`,
        `      ${kw("const")} ${v("code")} ${op("=")} ${cls("String")}${p("(")}${v("err")}${op("?.")}${prop("code")} ${op("??")} ${v("err")}${op("?.")}${prop("status")} ${op("??")} ${str('""')}${p(");")}`,
        `      ${kw("if")} ${p("(")}${op("!")}${v("TRANSIENT")}${p(".")}${fn("test")}${p("(")}${v("code")}${p(")")} ${op("||")} ${v("i")} ${op("===")} ${v("attempts")} ${op("-")} ${num("1")}${p(")")} ${kw("break")}${p(";")}`,
        `      ${kw("const")} ${v("delay")} ${op("=")} ${cls("Math")}${p(".")}${fn("random")}${p("()")} ${op("*")} ${v("baseMs")} ${op("*")} ${p("(")}${num("2")} ${op("**")} ${v("i")}${p(");")}`,
        `      ${kw("await new")} ${cls("Promise")}${p("(")}${v("r")} ${op("=&gt;")} ${fn("setTimeout")}${p("(")}${v("r")}${p(",")} ${v("delay")}${p("));")}`,
        `    ${p("}")}`,
        `  ${p("}")}`,
        `  ${kw("throw")} ${v("lastErr")}${p(";")}`,
        p("}"),
    ]},
    { id: "py", label: "Python", file: "scheduler.py", active: 8, lines: [
        cmt("# Priority job queue with deterministic tie-breaking"),
        `${kw("from")} ${ns("dataclasses")} ${kw("import")} ${cls("dataclass")}${p(",")} ${fn("field")}`,
        `${kw("import")} ${ns("heapq")}${p(",")} ${ns("time")}`,
        "",
        dec("@dataclass(order=True, frozen=True)"),
        `${kw("class")} ${cls("Job")}${p(":")}`,
        `    ${prop("run_at")}${p(":")} ${ty("float")}`,
        `    ${prop("seq")}${p(":")} ${ty("int")}`,
        `    ${prop("name")}${p(":")} ${ty("str")} ${op("=")} ${fn("field")}${p("(")}${v("compare")}${op("=")}${v("False")}${p(")")}`,
        "",
        `${kw("class")} ${cls("Scheduler")}${p(":")}`,
        `    ${kw("def")} ${fn("__init__")}${p("(")}${v("self")}${p(")")} ${op("-&gt;")} ${v("None")}${p(":")}`,
        `        ${v("self")}${p(".")}${prop("_heap")}${p(":")} ${ty("list")}${p("[")}${cls("Job")}${p("]")} ${op("=")} ${p("[]")}`,
        `        ${v("self")}${p(".")}${prop("_seq")} ${op("=")} ${num("0")}`,
        "",
        `    ${kw("def")} ${fn("schedule")}${p("(")}${v("self")}${p(",")} ${v("name")}${p(":")} ${ty("str")}${p(",")} ${v("delay_s")}${p(":")} ${ty("float")}${p(")")} ${op("-&gt;")} ${cls("Job")}${p(":")}`,
        `        ${v("self")}${p(".")}${prop("_seq")} ${op("+=")} ${num("1")}`,
        `        ${v("job")} ${op("=")} ${cls("Job")}${p("(")}${ns("time")}${p(".")}${fn("monotonic")}${p("()")} ${op("+")} ${v("delay_s")}${p(",")} ${v("self")}${p(".")}${prop("_seq")}${p(",")} ${v("name")}${p(")")}`,
        `        ${ns("heapq")}${p(".")}${fn("heappush")}${p("(")}${v("self")}${p(".")}${prop("_heap")}${p(",")} ${v("job")}${p(")")}`,
        `        ${kw("return")} ${v("job")}`,
    ]},
    { id: "rs", label: "Rust", file: "ring_buffer.rs", active: 10, lines: [
        cmt("// Fixed-capacity ring buffer with zero heap reallocation"),
        `${kw("use")} ${ns("std")}${p("::")}${ns("fmt")}${p(";")}`,
        "",
        dec("#[derive(Debug, Clone)]"),
        `${kw("pub struct")} ${cls("RingBuffer")}${p("&lt;")}${cls("T")}${p(",")} ${kw("const")} ${v("N")}${p(":")} ${ty("usize")}${p("&gt; {")}`,
        `    ${prop("slots")}${p(": [")}${cls("Option")}${p("&lt;")}${cls("T")}${p("&gt;;")} ${v("N")}${p("],")}`,
        `    ${prop("head")}${p(":")} ${ty("usize")}${p(",")} ${prop("len")}${p(":")} ${ty("usize")}${p(",")}`,
        p("}"),
        "",
        `${kw("impl")}${p("&lt;")}${cls("T")}${p(",")} ${kw("const")} ${v("N")}${p(":")} ${ty("usize")}${p("&gt;")} ${cls("RingBuffer")}${p("&lt;")}${cls("T")}${p(",")} ${v("N")}${p("&gt; {")}`,
        `    ${kw("pub fn")} ${fn("push")}${p("(")}${op("&amp;")}${kw("mut")} ${v("self")}${p(",")} ${v("value")}${p(":")} ${cls("T")}${p(")")} ${op("-&gt;")} ${cls("Option")}${p("&lt;")}${cls("T")}${p("&gt; {")}`,
        `        ${kw("let")} ${v("idx")} ${op("=")} ${p("(")}${v("self")}${p(".")}${prop("head")} ${op("+")} ${v("self")}${p(".")}${prop("len")}${p(")")} ${op("%")} ${v("N")}${p(";")}`,
        `        ${kw("let")} ${v("evicted")} ${op("=")} ${v("self")}${p(".")}${prop("slots")}${p("[")}${v("idx")}${p("].")}${fn("replace")}${p("(")}${v("value")}${p(");")}`,
        `        ${kw("if")} ${v("self")}${p(".")}${prop("len")} ${op("==")} ${v("N")} ${p("{")} ${v("self")}${p(".")}${prop("head")} ${op("=")} ${p("(")}${v("self")}${p(".")}${prop("head")} ${op("+")} ${num("1")}${p(")")} ${op("%")} ${v("N")}${p("; }")}`,
        `        ${kw("else")} ${p("{")} ${v("self")}${p(".")}${prop("len")} ${op("+=")} ${num("1")}${p("; }")}`,
        `        ${v("evicted")}`,
        `    ${p("}")}`,
        p("}"),
    ]},
    { id: "blood", label: "Blood", file: "orders.blood", active: 13, lines: [
        cmt("// Capability-typed billing service with explicit effects"),
        `${kw("namespace")} ${ns("billing")}`,
        "",
        `${kw("pub struct")} ${cls("LineItem")} ${p("{")}`,
        `    ${prop("sku")}${p(":")} ${ty("str")}`,
        `    ${prop("cents")}${p(":")} ${ty("u64")}`,
        `    ${prop("qty")}${p(":")} ${ty("u64")} ${op("=")} ${num("1")}`,
        p("}"),
        "",
        `${kw("pub fn")} ${cls("LineItem")}${p(".")}${fn("subtotal")}${p("(")}${v("item")}${p(":")} ${cls("LineItem")}${p(")")} ${op("-&gt;")} ${ty("u64")} ${p("{")}`,
        `    ${v("item")}${p(".")}${prop("cents")} ${op("*")} ${v("item")}${p(".")}${prop("qty")}`,
        p("}"),
        "",
        `${kw("pub fn")} ${fn("fetch_invoice")}${p("(")}${v("id")}${p(":")} ${ty("str")}${p(")")} ${op("-&gt;")} ${cls("Result")}${p("&lt;")}${cls("Invoice")}${p(",")} ${cls("HttpError")}${p("&gt;")}`,
        `    ${kw("needs")} ${p("{")} ${ns("http")}${p(".")}${cls("Client")} ${p("}")}`,
        p("{"),
        `    ${kw("let")} ${v("client")} ${op("=")} ${ns("http")}${p(".")}${cls("Client")} ${p("{")} ${prop("base")}${p(":")} ${str('"https://api.ledger.dev"')} ${p("}")}`,
        `    ${v("client")}${p(".")}${fn("get")}${p("(")}${str('"/invoices/"')} ${op("+")} ${v("id")}${p(")")}${op("?")}${p(".")}${fn("json")}${p("()")}`,
        p("}"),
    ]},
    { id: "rattle", label: "Rattle", file: "vec.rtl", active: 10, lines: [
        cmt("// Proof-carrying bounds-free indexing verified by AnTT"),
        `${kw("use")} ${ns("core")}${p("::")}${ns("specs")}${p(";")}`,
        "",
        `${kw("pub struct")} ${cls("BoundedVec")}${p("&lt;")}${cls("T")}${p("&gt; {")}`,
        `    ${prop("buffer")}${p(":")} ${cls("RawBuf")}${p("&lt;")}${cls("T")}${p("&gt;,")}`,
        `    ${prop("len")}${p(":")} ${ty("usize")}${p(",")}`,
        p("}"),
        "",
        `${kw("impl")}${p("&lt;")}${cls("T")}${p("&gt;")} ${cls("BoundedVec")}${p("&lt;")}${cls("T")}${p("&gt; {")}`,
        `    ${dec("#[total]")}`,
        `    ${kw("pub fn")} ${fn("at")}${p("(")}${op("&amp;")}${v("self")}${p(",")} ${v("index")}${p(":")} ${ty("usize")}${p(")")} ${op("-&gt;")} ${op("&amp;")}${cls("T")}`,
        `        ${kw("requires")} ${p("{")} ${v("index")} ${op("&lt;")} ${fn("length")} ${v("self")}${p(".")}${prop("now")} ${p("}")}`,
        `        ${kw("ensures")}  ${p("{")} ${ns("specs")}${p(".")}${cls("IsAt")} ${v("self")}${p(".")}${prop("now")} ${v("index")} ${v("result")}${p(".")}${prop("now")} ${p("}")}`,
        `    ${p("{")}`,
        `        ${kw("unsafe")} ${p("{")}`,
        `            ${op("&amp;*")}${v("self")}${p(".")}${prop("buffer")}${p(".")}${fn("as_ptr")}${p("().")}${fn("add")}${p("(")}${v("index")}${p(")")}`,
        `        ${p("}")}`,
        `    ${p("}")}`,
        p("}"),
    ]},
    { id: "clj", label: "Clojure", file: "ledger.clj", active: 10, lines: [
        cmt(";; Pure transaction rollup by currency with regex validation"),
        `${p("(")}${kw("ns")} ${ns("ledger.core")}`,
        `  ${p("(")}${prop(":require")} ${p("[")}${ns("clojure.string")} ${prop(":as")} ${ns("str")}${p("]))")}`,
        "",
        `${p("(")}${kw("def")} ${v("iso-code")} ${esc('#"^[A-Z]{3}$"')}${p(")")}`,
        "",
        `${p("(")}${kw("defn")} ${fn("valid-entry?")}`,
        `  ${p("[{")}${prop(":keys")} ${p("[")}${v("currency")} ${v("amount")}${p("]}]")}`,
        `  ${p("(")}${kw("and")} ${p("(")}${fn("re-matches")} ${v("iso-code")} ${v("currency")}${p(")")} ${p("(")}${op("&gt;")} ${v("amount")} ${num("0")}${p(")))")}`,
        "",
        `${p("(")}${kw("defn")} ${fn("summarize-totals")} ${p("[")}${v("entries")}${p("]")}`,
        `  ${p("(")}${op("-&gt;&gt;")} ${v("entries")}`,
        `       ${p("(")}${fn("filter")} ${fn("valid-entry?")}${p(")")}`,
        `       ${p("(")}${fn("group-by")} ${prop(":currency")}${p(")")}`,
        `       ${p("(")}${fn("reduce-kv")}`,
        `         ${p("(")}${kw("fn")} ${p("[")}${v("acc")} ${v("ccy")} ${v("rows")}${p("]")}`,
        `           ${p("(")}${fn("assoc")} ${v("acc")} ${v("ccy")} ${p("(")}${fn("transduce")} ${p("(")}${fn("map")} ${prop(":amount")}${p(")")} ${op("+")} ${num("0")} ${v("rows")}${p(")))")}`,
        `         ${p("{})))")}`,
    ]},
    { id: "go", label: "Go", file: "pool.go", active: 8, lines: [
        cmt("// Bounded worker pool with context cancellation"),
        `${kw("package")} ${ns("worker")}`,
        "",
        `${kw("import")} ${p("(")}${str('"context"')}${p(";")} ${str('"sync"')}${p(")")}`,
        "",
        `${kw("type")} ${cls("Task")} ${kw("func")}${p("(")}${ns("context")}${p(".")}${cls("Context")}${p(")")} ${ty("error")}`,
        "",
        `${kw("func")} ${fn("RunAll")}${p("(")}${v("ctx")} ${ns("context")}${p(".")}${cls("Context")}${p(",")} ${v("limit")} ${ty("int")}${p(",")} ${v("tasks")} ${p("[]")}${cls("Task")}${p(")")} ${ty("error")} ${p("{")}`,
        `    ${v("sem")} ${op(":=")} ${fn("make")}${p("(")}${kw("chan")} ${kw("struct")}${p("{},")} ${v("limit")}${p(")")}`,
        `    ${kw("var")} ${v("wg")} ${ns("sync")}${p(".")}${cls("WaitGroup")}`,
        `    ${v("errCh")} ${op(":=")} ${fn("make")}${p("(")}${kw("chan")} ${ty("error")}${p(",")} ${num("1")}${p(")")}`,
        `    ${kw("for")} ${v("_")}${p(",")} ${v("t")} ${op(":=")} ${kw("range")} ${v("tasks")} ${p("{")}`,
        `        ${v("wg")}${p(".")}${fn("Add")}${p("(")}${num("1")}${p(")")}`,
        `        ${v("sem")} ${op("&lt;-")} ${kw("struct")}${p("{}{}")}`,
        `        ${kw("go func")}${p("(")}${v("fn")} ${cls("Task")}${p(") {")}`,
        `            ${kw("defer func")}${p("() {")} ${op("&lt;-")}${v("sem")}${p(";")} ${v("wg")}${p(".")}${fn("Done")}${p("() }()")}`,
        `            ${kw("if")} ${v("err")} ${op(":=")} ${fn("fn")}${p("(")}${v("ctx")}${p(");")} ${v("err")} ${op("!=")} ${v("nil")} ${p("{")} ${kw("select")} ${p("{")} ${kw("case")} ${v("errCh")} ${op("&lt;-")} ${v("err")}${p(":")} ${kw("default")}${p(": } }")}`,
        `        ${p("}(")}${v("t")}${p(")")}`,
        `    ${p("}")}`,
        `    ${v("wg")}${p(".")}${fn("Wait")}${p("();")} ${kw("select")} ${p("{")} ${kw("case")} ${v("e")} ${op(":=")} ${op("&lt;-")}${v("errCh")}${p(":")} ${kw("return")} ${v("e")}${p(";")} ${kw("default")}${p(":")} ${kw("return")} ${v("nil")} ${p("}")}`,
        p("}"),
    ]},
    { id: "java", label: "Java", file: "Money.java", active: 7, lines: [
        cmt("// Immutable minor-unit currency value object"),
        `${kw("package")} ${ns("io.ledger.core")}${p(";")}`,
        "",
        `${kw("import")} ${ns("java.util")}${p(".")}${cls("Currency")}${p(";")}`,
        "",
        `${kw("public record")} ${cls("Money")}${p("(")}${ty("long")} ${v("minorUnits")}${p(",")} ${cls("Currency")} ${v("currency")}${p(") {")}`,
        `    ${kw("public")} ${cls("Money")} ${p("{")}`,
        `        ${kw("if")} ${p("(")}${v("currency")} ${op("==")} ${v("null")}${p(")")} ${kw("throw new")} ${cls("IllegalArgumentException")}${p("(")}${str('"currency required"')}${p(");")}`,
        `    ${p("}")}`,
        "",
        `    ${kw("public")} ${cls("Money")} ${fn("plus")}${p("(")}${cls("Money")} ${v("other")}${p(") {")}`,
        `        ${kw("if")} ${p("(")}${op("!")}${v("this")}${p(".")}${prop("currency")}${p(".")}${fn("equals")}${p("(")}${v("other")}${p(".")}${prop("currency")}${p("))")}`,
        `            ${kw("throw new")} ${cls("IllegalStateException")}${p("(")}${str('"currency mismatch"')}${p(");")}`,
        `        ${kw("return new")} ${cls("Money")}${p("(")}${cls("Math")}${p(".")}${fn("addExact")}${p("(")}${v("minorUnits")}${p(",")} ${v("other")}${p(".")}${prop("minorUnits")}${p("),")} ${v("currency")}${p(");")}`,
        `    ${p("}")}`,
        "",
        `    ${dec("@Override")} ${kw("public")} ${ty("String")} ${fn("toString")}${p("() {")}`,
        `        ${kw("return")} ${ty("String")}${p(".")}${fn("format")}${p("(")}${str('"')}${esc("%s")}${str(" ")}${esc("%.2f")}${str('"')}${p(",")} ${v("currency")}${p(".")}${fn("getCurrencyCode")}${p("(),")} ${v("minorUnits")} ${op("/")} ${num("100.0")}${p(");")}`,
        `    ${p("}")}`,
        p("}"),
    ]},
    { id: "c", label: "C", file: "arena.c", active: 12, lines: [
        cmt("/* Bump allocator over a fixed backing buffer */"),
        `${dec("#include")} ${str("&lt;stddef.h&gt;")}`,
        `${dec("#include")} ${str("&lt;stdint.h&gt;")}`,
        "",
        `${kw("typedef struct")} ${p("{")}`,
        `    ${ty("uint8_t")} ${op("*")}${prop("base")}${p(";")} ${ty("size_t")} ${prop("cap")}${p(";")} ${ty("size_t")} ${prop("offset")}${p(";")}`,
        `${p("}")} ${cls("Arena")}${p(";")}`,
        "",
        `${kw("static inline")} ${ty("size_t")} ${fn("align_up")}${p("(")}${ty("size_t")} ${v("n")}${p(",")} ${ty("size_t")} ${v("align")}${p(") {")}`,
        `    ${kw("return")} ${p("(")}${v("n")} ${op("+")} ${v("align")} ${op("-")} ${num("1")}${p(")")} ${op("&amp;")} ${op("~")}${p("(")}${v("align")} ${op("-")} ${num("1")}${p(");")}`,
        p("}"),
        "",
        `${ty("void")} ${op("*")}${fn("arena_alloc")}${p("(")}${cls("Arena")} ${op("*")}${v("a")}${p(",")} ${ty("size_t")} ${v("size")}${p(",")} ${ty("size_t")} ${v("align")}${p(") {")}`,
        `    ${ty("size_t")} ${v("pos")} ${op("=")} ${fn("align_up")}${p("(")}${v("a")}${op("-&gt;")}${prop("offset")}${p(",")} ${v("align")}${p(");")}`,
        `    ${kw("if")} ${p("(")}${v("pos")} ${op("+")} ${v("size")} ${op("&gt;")} ${v("a")}${op("-&gt;")}${prop("cap")}${p(")")} ${kw("return")} ${v("NULL")}${p(";")}`,
        `    ${v("a")}${op("-&gt;")}${prop("offset")} ${op("=")} ${v("pos")} ${op("+")} ${v("size")}${p(";")}`,
        `    ${kw("return")} ${v("a")}${op("-&gt;")}${prop("base")} ${op("+")} ${v("pos")}${p(";")}`,
        p("}"),
    ]},
    { id: "cpp", label: "C++", file: "lru_cache.hpp", active: 14, lines: [
        cmt("// O(1) LRU cache backed by intrusive list + hash index"),
        `${dec("#pragma once")}`,
        `${dec("#include")} ${str("&lt;list&gt;")}`,
        `${dec("#include")} ${str("&lt;optional&gt;")}`,
        `${dec("#include")} ${str("&lt;unordered_map&gt;")}`,
        "",
        `${kw("namespace")} ${ns("cache")} ${p("{")}`,
        `${kw("template")} ${p("&lt;")}${kw("typename")} ${cls("K")}${p(",")} ${kw("typename")} ${cls("V")}${p("&gt;")}`,
        `${kw("class")} ${cls("LruCache")} ${p("{")}`,
        `    ${ty("size_t")} ${prop("cap_")}${p(";")}`,
        `    ${ns("std")}${p("::")}${cls("list")}${p("&lt;")}${ns("std")}${p("::")}${cls("pair")}${p("&lt;")}${cls("K")}${p(",")} ${cls("V")}${p("&gt;&gt;")} ${prop("order_")}${p(";")}`,
        `    ${ns("std")}${p("::")}${cls("unordered_map")}${p("&lt;")}${cls("K")}${p(",")} ${kw("typename")} ${kw("decltype")}${p("(")}${prop("order_")}${p(")::")}${ty("iterator")}${p("&gt;")} ${prop("index_")}${p(";")}`,
        `${kw("public")}${p(":")}`,
        `    ${kw("explicit")} ${fn("LruCache")}${p("(")}${ty("size_t")} ${v("cap")}${p("):")} ${prop("cap_")}${p("(")}${v("cap")}${p(") {}")}`,
        `    ${ns("std")}${p("::")}${cls("optional")}${p("&lt;")}${cls("V")}${p("&gt;")} ${fn("get")}${p("(")}${kw("const")} ${cls("K")}${op("&amp;")} ${v("key")}${p(") {")}`,
        `        ${kw("auto")} ${v("it")} ${op("=")} ${prop("index_")}${p(".")}${fn("find")}${p("(")}${v("key")}${p(");")}`,
        `        ${kw("if")} ${p("(")}${v("it")} ${op("==")} ${prop("index_")}${p(".")}${fn("end")}${p("())")} ${kw("return")} ${ns("std")}${p("::")}${v("nullopt")}${p(";")}`,
        `        ${prop("order_")}${p(".")}${fn("splice")}${p("(")}${prop("order_")}${p(".")}${fn("begin")}${p("(),")} ${prop("order_")}${p(",")} ${v("it")}${op("-&gt;")}${prop("second")}${p(");")}`,
        `        ${kw("return")} ${v("it")}${op("-&gt;")}${prop("second")}${op("-&gt;")}${prop("second")}${p(";")}`,
        `    ${p("}")}`,
        `${p("};")}`,
        p("}"),
    ]},
    { id: "cs", label: "C#", file: "CircuitBreaker.cs", active: 10, lines: [
        cmt("// Lightweight circuit breaker for downstream HTTP calls"),
        `${kw("namespace")} ${ns("Resilience.Http")}${p(";")}`,
        "",
        `${kw("public sealed class")} ${cls("CircuitBreaker")}${p("(")}${ty("int")} ${v("threshold")} ${op("=")} ${num("5")}${p(",")} ${ty("int")} ${v("cooldownSec")} ${op("=")} ${num("30")}${p(")")}`,
        p("{"),
        `    ${kw("private")} ${ty("int")} ${prop("_failures")}${p(";")}`,
        `    ${kw("private")} ${cls("DateTimeOffset")} ${prop("_openUntil")} ${op("=")} ${cls("DateTimeOffset")}${p(".")}${prop("MinValue")}${p(";")}`,
        "",
        `    ${kw("public")} ${ty("bool")} ${prop("IsOpen")} ${op("=&gt;")} ${cls("DateTimeOffset")}${p(".")}${prop("UtcNow")} ${op("&lt;")} ${prop("_openUntil")}${p(";")}`,
        "",
        `    ${kw("public async")} ${cls("Task")}${p("&lt;")}${cls("T")}${p("&gt;")} ${fn("ExecuteAsync")}${p("&lt;")}${cls("T")}${p("&gt;(")}${cls("Func")}${p("&lt;")}${cls("Task")}${p("&lt;")}${cls("T")}${p("&gt;&gt;")} ${v("action")}${p(")")}`,
        `    ${p("{")}`,
        `        ${kw("if")} ${p("(")}${prop("IsOpen")}${p(")")} ${kw("throw new")} ${cls("InvalidOperationException")}${p("(")}${str('"Circuit is open"')}${p(");")}`,
        `        ${kw("try")} ${p("{")} ${kw("var")} ${v("res")} ${op("=")} ${kw("await")} ${fn("action")}${p("();")} ${prop("_failures")} ${op("=")} ${num("0")}${p(";")} ${kw("return")} ${v("res")}${p("; }")}`,
        `        ${kw("catch")} ${p("{")}`,
        `            ${kw("if")} ${p("(")}${op("++")}${prop("_failures")} ${op("&gt;=")} ${v("threshold")}${p(")")} ${prop("_openUntil")} ${op("=")} ${cls("DateTimeOffset")}${p(".")}${prop("UtcNow")}${p(".")}${fn("AddSeconds")}${p("(")}${v("cooldownSec")}${p(");")}`,
        `            ${kw("throw")}${p(";")}`,
        `        ${p("}")}`,
        `    ${p("}")}`,
        p("}"),
    ]},
    { id: "swift", label: "Swift", file: "Debouncer.swift", active: 11, lines: [
        cmt("// Actor-isolated async debouncer for search inputs"),
        `${kw("import")} ${ns("Foundation")}`,
        "",
        `${kw("public actor")} ${cls("Debouncer")} ${p("{")}`,
        `    ${kw("private let")} ${prop("delay")}${p(":")} ${cls("Duration")}`,
        `    ${kw("private var")} ${prop("pending")}${p(":")} ${cls("Task")}${p("&lt;")}${ty("Void")}${p(",")} ${ty("Never")}${p("&gt;?")}`,
        "",
        `    ${kw("public init")}${p("(")}${v("delay")}${p(":")} ${cls("Duration")} ${op("=")} ${p(".")}${fn("milliseconds")}${p("(")}${num("250")}${p(")) {")}`,
        `        ${v("self")}${p(".")}${prop("delay")} ${op("=")} ${v("delay")}`,
        `    ${p("}")}`,
        "",
        `    ${kw("public func")} ${fn("submit")}${p("(")}${dec("@escaping")} ${dec("@Sendable")} ${v("work")}${p(": ()")} ${kw("async")} ${op("-&gt;")} ${ty("Void")}${p(") {")}`,
        `        ${prop("pending")}${op("?.")}${fn("cancel")}${p("()")}`,
        `        ${prop("pending")} ${op("=")} ${cls("Task")} ${p("{")}`,
        `            ${kw("try")}${op("?")} ${kw("await")} ${cls("Task")}${p(".")}${fn("sleep")}${p("(")}${prop("for")}${p(":")} ${prop("delay")}${p(")")}`,
        `            ${kw("guard")} ${op("!")}${cls("Task")}${p(".")}${prop("isCancelled")} ${kw("else")} ${p("{")} ${kw("return")} ${p("}")}`,
        `            ${kw("await")} ${fn("work")}${p("()")}`,
        `        ${p("}")}`,
        `    ${p("}")}`,
        p("}"),
    ]},
    { id: "kt", label: "Kotlin", file: "Result.kt", active: 8, lines: [
        cmt("// Exhaustive domain result with railway combinators"),
        `${kw("package")} ${ns("app.domain")}`,
        "",
        `${kw("sealed interface")} ${cls("Outcome")}${p("&lt;")}${kw("out")} ${cls("T")}${p("&gt; {")}`,
        `    ${kw("data class")} ${cls("Ok")}${p("&lt;")}${cls("T")}${p("&gt;(")}${kw("val")} ${prop("value")}${p(":")} ${cls("T")}${p(") :")} ${cls("Outcome")}${p("&lt;")}${cls("T")}${p("&gt;")}`,
        `    ${kw("data class")} ${cls("Err")}${p("(")}${kw("val")} ${prop("code")}${p(":")} ${ty("Int")}${p(",")} ${kw("val")} ${prop("reason")}${p(":")} ${ty("String")}${p(") :")} ${cls("Outcome")}${p("&lt;")}${ty("Nothing")}${p("&gt;")}`,
        p("}"),
        "",
        `${kw("inline fun")} ${p("&lt;")}${cls("T")}${p(",")} ${cls("R")}${p("&gt;")} ${cls("Outcome")}${p("&lt;")}${cls("T")}${p("&gt;.")}${fn("map")}${p("(")}${v("transform")}${p(": (")}${cls("T")}${p(")")} ${op("-&gt;")} ${cls("R")}${p("):")} ${cls("Outcome")}${p("&lt;")}${cls("R")}${p("&gt;")} ${op("=")}`,
        `    ${kw("when")} ${p("(")}${v("this")}${p(") {")}`,
        `        ${kw("is")} ${cls("Outcome")}${p(".")}${cls("Ok")} ${op("-&gt;")} ${cls("Outcome")}${p(".")}${cls("Ok")}${p("(")}${fn("transform")}${p("(")}${prop("value")}${p("))")}`,
        `        ${kw("is")} ${cls("Outcome")}${p(".")}${cls("Err")} ${op("-&gt;")} ${v("this")}`,
        `    ${p("}")}`,
        "",
        `${kw("fun")} ${fn("parsePort")}${p("(")}${v("raw")}${p(":")} ${ty("String")}${p("):")} ${cls("Outcome")}${p("&lt;")}${ty("Int")}${p("&gt;")} ${op("=")}`,
        `    ${v("raw")}${p(".")}${fn("toIntOrNull")}${p("()")}${op("?.")}${fn("takeIf")} ${p("{")} ${v("it")} ${kw("in")} ${num("1")}${op("..")}${num("65535")} ${p("}")}`,
        `        ${op("?.")}${fn("let")} ${p("{")} ${cls("Outcome")}${p(".")}${cls("Ok")}${p("(")}${v("it")}${p(") }")} ${op("?:")} ${cls("Outcome")}${p(".")}${cls("Err")}${p("(")}${num("400")}${p(",")} ${str('"Invalid port"')}${p(")")}`,
    ]},
    { id: "rb", label: "Ruby", file: "slugify.rb", active: 9, lines: [
        cmt("# URL-safe slug generator with collision suffixing"),
        `${kw("module")} ${ns("TextUtils")}`,
        `  ${v("NON_ALNUM")} ${op("=")} ${esc("/[^a-z0-9]+/i")}`,
        "",
        `  ${kw("class")} ${cls("SlugRegistry")}`,
        `    ${kw("def")} ${fn("initialize")}`,
        `      ${prop("@seen")} ${op("=")} ${cls("Hash")}${p(".")}${fn("new")}${p("(")}${num("0")}${p(")")}`,
        `    ${kw("end")}`,
        "",
        `    ${kw("def")} ${fn("register")}${p("(")}${v("title")}${p(")")}`,
        `      ${v("base")} ${op("=")} ${v("title")}${p(".")}${fn("downcase")}${p(".")}${fn("gsub")}${p("(")}${v("NON_ALNUM")}${p(",")} ${str('"-"')}${p(").")}${fn("gsub")}${p("(")}${esc("/^-|-$/")}${p(",")} ${str('""')}${p(")")}`,
        `      ${v("count")} ${op("=")} ${prop("@seen")}${p("[")}${v("base")}${p("]")} ${op("+=")} ${num("1")}`,
        `      ${v("count")} ${op("==")} ${num("1")} ${op("?")} ${v("base")} ${op(":")} ${str('"')}${esc("#{")}${v("base")}${esc("}")}${str("-")}${esc("#{")}${v("count")}${esc("}")}${str('"')}`,
        `    ${kw("end")}`,
        `  ${kw("end")}`,
        kw("end"),
    ]},
    { id: "php", label: "PHP", file: "Router.php", active: 10, lines: [
        cmt("// Minimal regex route matcher with named parameters"),
        `${dec("&lt;?php")}`,
        `${kw("declare")}${p("(")}${prop("strict_types")}${op("=")}${num("1")}${p(");")}`,
        "",
        `${kw("namespace")} ${ns("App\\Http")}${p(";")}`,
        "",
        `${kw("final class")} ${cls("Router")} ${p("{")}`,
        `    ${cmt("/** @var array&lt;string, callable&gt; */")}`,
        `    ${kw("private")} ${ty("array")} ${prop("$routes")} ${op("=")} ${p("[];")}`,
        "",
        `    ${kw("public function")} ${fn("get")}${p("(")}${ty("string")} ${v("$pattern")}${p(",")} ${ty("callable")} ${v("$handler")}${p("):")} ${ty("void")} ${p("{")}`,
        `        ${v("$regex")} ${op("=")} ${fn("preg_replace")}${p("(")}${esc("'/\\{(\\w+)\\}/'")}${p(",")} ${str("'(?P&lt;$1&gt;[^/]+)'")}${p(",")} ${v("$pattern")}${p(");")}`,
        `        ${v("$this")}${op("-&gt;")}${prop("routes")}${p("[")}${str('"#^"')}${op(".")}${v("$regex")}${op(".")}${str('"$#"')}${p("]")} ${op("=")} ${v("$handler")}${p(";")}`,
        `    ${p("}")}`,
        "",
        `    ${kw("public function")} ${fn("dispatch")}${p("(")}${ty("string")} ${v("$path")}${p("):")} ${ty("mixed")} ${p("{")}`,
        `        ${kw("foreach")} ${p("(")}${v("$this")}${op("-&gt;")}${prop("routes")} ${kw("as")} ${v("$rx")} ${op("=&gt;")} ${v("$fn")}${p(") {")}`,
        `            ${kw("if")} ${p("(")}${fn("preg_match")}${p("(")}${v("$rx")}${p(",")} ${v("$path")}${p(",")} ${v("$m")}${p("))")} ${kw("return")} ${v("$fn")}${p("(")}${v("$m")}${p(");")}`,
        `        ${p("}")}`,
        `        ${kw("return")} ${v("null")}${p(";")}`,
        `    ${p("}")}`,
        p("}"),
    ]},
    { id: "html", label: "HTML", file: "invoice.html", active: 6, lines: [
        cmt("&lt;!-- Accessible summary card with semantic landmarks --&gt;"),
        `${p("&lt;")}${cls("article")} ${prop("class")}${op("=")}${str('"card"')} ${prop("aria-labelledby")}${op("=")}${str('"inv-title"')}${p("&gt;")}`,
        `  ${p("&lt;")}${cls("header")} ${prop("class")}${op("=")}${str('"card-head"')}${p("&gt;")}`,
        `    ${p("&lt;")}${cls("h2")} ${prop("id")}${op("=")}${str('"inv-title"')}${p("&gt;")}${v("Invoice #4092")}${p("&lt;/")}${cls("h2")}${p("&gt;")}`,
        `    ${p("&lt;")}${cls("time")} ${prop("datetime")}${op("=")}${str('"2026-12-29"')}${p("&gt;")}${v("Dec 29, 2026")}${p("&lt;/")}${cls("time")}${p("&gt;")}`,
        `  ${p("&lt;/")}${cls("header")}${p("&gt;")}`,
        `  ${p("&lt;")}${cls("dl")} ${prop("class")}${op("=")}${str('"totals"')}${p("&gt;")}`,
        `    ${p("&lt;")}${cls("dt")}${p("&gt;")}${v("Subtotal")}${p("&lt;/")}${cls("dt")}${p("&gt;")}${p("&lt;")}${cls("dd")}${p("&gt;")}${v("$1,240.00")}${p("&lt;/")}${cls("dd")}${p("&gt;")}`,
        `    ${p("&lt;")}${cls("dt")}${p("&gt;")}${v("Status")}${p("&lt;/")}${cls("dt")}${p("&gt;")}${p("&lt;")}${cls("dd")} ${prop("data-state")}${op("=")}${str('"paid"')}${p("&gt;")}${v("Paid")}${p("&lt;/")}${cls("dd")}${p("&gt;")}`,
        `  ${p("&lt;/")}${cls("dl")}${p("&gt;")}`,
        `  ${p("&lt;")}${cls("footer")}${p("&gt;")}`,
        `    ${p("&lt;")}${cls("a")} ${prop("href")}${op("=")}${str('"/invoices/4092.pdf"')} ${prop("download")}${p("&gt;")}${v("Download PDF")}${p("&lt;/")}${cls("a")}${p("&gt;")}`,
        `  ${p("&lt;/")}${cls("footer")}${p("&gt;")}`,
        `${p("&lt;/")}${cls("article")}${p("&gt;")}`,
    ]},
    { id: "css", label: "CSS", file: "layout.css", active: 9, lines: [
        cmt("/* Responsive container query card grid */"),
        `${dec("@layer")} ${ns("components")} ${p("{")}`,
        `  ${cls(".grid-shell")} ${p("{")}`,
        `    ${prop("container-type")}${p(":")} ${v("inline-size")}${p(";")}`,
        `    ${prop("display")}${p(":")} ${v("grid")}${p(";")}`,
        `    ${prop("grid-template-columns")}${p(":")} ${fn("repeat")}${p("(")}${v("auto-fit")}${p(",")} ${fn("minmax")}${p("(")}${num("18rem")}${p(",")} ${num("1fr")}${p("));")}`,
        `    ${prop("gap")}${p(":")} ${fn("clamp")}${p("(")}${num("0.75rem")}${p(",")} ${num("2vw")}${p(",")} ${num("1.5rem")}${p(");")}`,
        `  ${p("}")}`,
        "",
        `  ${cls(".card")}${p(":")}${fn("has")}${p("(")}${cls("img")}${p("):")}${prop("hover")} ${p("{")}`,
        `    ${prop("border-color")}${p(":")} ${fn("color-mix")}${p("(")}${kw("in")} ${v("oklch")}${p(",")} ${fn("var")}${p("(")}${prop("--accent")}${p(")")} ${num("65%")}${p(",")} ${v("transparent")}${p(");")}`,
        `    ${prop("transform")}${p(":")} ${fn("translateY")}${p("(")}${num("-2px")}${p(");")}`,
        `  ${p("}")}`,
        p("}"),
    ]},
    { id: "sql", label: "SQL", file: "cohort_retention.sql", active: 6, lines: [
        cmt("-- 30-day rolling active customers by signup cohort"),
        `${kw("WITH")} ${cls("cohorts")} ${kw("AS")} ${p("(")}`,
        `    ${kw("SELECT")} ${prop("user_id")}${p(",")} ${fn("date_trunc")}${p("(")}${str("'month'")}${p(",")} ${prop("created_at")}${p(")")} ${kw("AS")} ${prop("cohort")}`,
        `    ${kw("FROM")} ${ns("billing")}${p(".")}${cls("accounts")}`,
        `    ${kw("WHERE")} ${prop("status")} ${op("=")} ${str("'active'")} ${kw("AND")} ${prop("created_at")} ${op("&gt;=")} ${fn("now")}${p("()")} ${op("-")} ${kw("INTERVAL")} ${str("'6 months'")}`,
        p(")"),
        `${kw("SELECT")}`,
        `    ${v("c")}${p(".")}${prop("cohort")}${p(",")}`,
        `    ${fn("count")}${p("(")}${kw("DISTINCT")} ${v("c")}${p(".")}${prop("user_id")}${p(")")} ${kw("AS")} ${prop("signed_up")}${p(",")}`,
        `    ${fn("count")}${p("(")}${kw("DISTINCT")} ${v("e")}${p(".")}${prop("user_id")}${p(")")} ${kw("AS")} ${prop("retained_30d")}`,
        `${kw("FROM")} ${cls("cohorts")} ${v("c")}`,
        `${kw("LEFT JOIN")} ${ns("telemetry")}${p(".")}${cls("events")} ${v("e")}`,
        `    ${kw("ON")} ${v("e")}${p(".")}${prop("user_id")} ${op("=")} ${v("c")}${p(".")}${prop("user_id")}`,
        `   ${kw("AND")} ${v("e")}${p(".")}${prop("occurred_at")} ${kw("BETWEEN")} ${v("c")}${p(".")}${prop("cohort")} ${kw("AND")} ${v("c")}${p(".")}${prop("cohort")} ${op("+")} ${kw("INTERVAL")} ${str("'30 days'")}`,
        `${kw("GROUP BY")} ${num("1")} ${kw("ORDER BY")} ${num("1")} ${kw("DESC")}${p(";")}`,
    ]},
    { id: "json", label: "JSON", file: "tsconfig.json", active: 6, lines: [
        p("{"),
        `  ${prop('"compilerOptions"')}${p(": {")}`,
        `    ${prop('"target"')}${p(":")} ${str('"ES2023"')}${p(",")}`,
        `    ${prop('"module"')}${p(":")} ${str('"NodeNext"')}${p(",")}`,
        `    ${prop('"strict"')}${p(":")} ${v("true")}${p(",")}`,
        `    ${prop('"noUncheckedIndexedAccess"')}${p(":")} ${v("true")}${p(",")}`,
        `    ${prop('"outDir"')}${p(":")} ${str('"./dist"')}${p(",")}`,
        `    ${prop('"paths"')}${p(": {")}`,
        `      ${prop('"@/*"')}${p(": [")}${str('"./src/*"')}${p("]")}`,
        `    ${p("}")}`,
        `  ${p("},")}`,
        `  ${prop('"include"')}${p(": [")}${str('"src/**/*.ts"')}${p("],")}`,
        `  ${prop('"exclude"')}${p(": [")}${str('"dist"')}${p(",")} ${str('"node_modules"')}${p("]")}`,
        p("}"),
    ]},
    { id: "yaml", label: "YAML", file: "ci.yaml", active: 7, lines: [
        cmt("# Release verification pipeline"),
        `${prop("name")}${p(":")} ${str("CI")}`,
        `${prop("on")}${p(":")}`,
        `  ${prop("push")}${p(": {")} ${prop("branches")}${p(": [")}${str("main")}${p("] }")}`,
        `  ${prop("pull_request")}${p(": {}")}`,
        "",
        `${prop("jobs")}${p(":")}`,
        `  ${prop("verify")}${p(":")}`,
        `    ${prop("runs-on")}${p(":")} ${v("ubuntu-latest")}`,
        `    ${prop("timeout-minutes")}${p(":")} ${num("15")}`,
        `    ${prop("steps")}${p(":")}`,
        `      ${p("-")} ${prop("uses")}${p(":")} ${str("actions/checkout@v4")}`,
        `      ${p("-")} ${prop("name")}${p(":")} ${str("Run test suite")}`,
        `        ${prop("run")}${p(":")} ${str("cargo test --all-targets --locked")}`,
    ]},
    { id: "sh", label: "Bash", file: "backup.sh", active: 7, lines: [
        cmt("#!/usr/bin/env bash"),
        `${kw("set")} ${v("-euo")} ${v("pipefail")}`,
        "",
        `${v("SRC")}${op("=")}${str('"/var/lib/postgres/data"')}`,
        `${v("DEST")}${op("=")}${str('"/mnt/backups/pg-')}${esc("$(")}${fn("date")} ${v("+%F")}${esc(")")}${str('.tar.zst"')}`,
        `${v("KEEP")}${op("=")}${num("14")}`,
        "",
        `${kw("if")} ${p("[[")} ${op("!")} ${v("-d")} ${str('"$SRC"')} ${p("]];")} ${kw("then")}`,
        `  ${fn("printf")} ${str("'missing source: ")}${esc("%s\\n")}${str("'")} ${str('"$SRC"')} ${op("&gt;&amp;")}${num("2")}`,
        `  ${kw("exit")} ${num("1")}`,
        kw("fi"),
        "",
        `${fn("tar")} ${v("--zstd")} ${v("-cf")} ${str('"$DEST"')} ${str('"$SRC"')}`,
        `${fn("find")} ${str('"/mnt/backups"')} ${v("-name")} ${str('"pg-*.tar.zst"')} ${v("-mtime")} ${op("+")}${v("$KEEP")} ${v("-delete")}`,
    ]},
    { id: "md", label: "Markdown", file: "ARCHITECTURE.md", active: 5, lines: [
        `${p("#")} ${p("Event Log Storage")}`,
        "",
        `${v("All mutations append to a")} <span style="color:var(--tx-2);font-weight:600">**write-ahead segment**</span> ${v("before indexing.")}`,
        `${v("Readers open")} ${c("tx-3", "*immutable snapshots*", true)} ${v("without blocking writers.")}`,
        "",
        `${p("##")} ${p("Segment Layout")}`,
        `${c("amber", "-")} ${cls("`000001.seg`")} ${v("fixed 64 MiB frames with CRC32C checksums")}`,
        `${c("amber", "-")} ${cls("`000001.idx`")} ${v("sparse offset table built every 4,096 records")}`,
        "",
        `${cmt("&gt; Compaction merges closed segments in the background.")}`,
        "",
        `${v("See")} ${c("teal", "[Recovery Spec]")}${p("(")}${str("https://docs.example.dev/wal-recovery")}${p(")")} ${v("for crash invariants.")}`,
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
        .map((l, i) => `<div class="${i === item.active ? "active-ln" : ""}"><span class="ln">${i + 1}</span>${l || " "}</div>`)
        .join("");
}

// ── Palette Rendering ────────────────────────────────────────────────────────

function makeCard(name, hex) {
    const val = formatVal(name, hex);
    return `<div class="sw-card" data-copy="${val}" title="Click to copy ${val}">
        <div class="sw-chip" style="background:${hex}"></div>
        <div class="sw-top"><span>${name}</span></div>
        <div class="sw-val">${val}</div>
    </div>`;
}

function renderPalette() {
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
            meta.innerHTML = `<span class="matrix-meta-left"><span class="matrix-meta-dot" style="background:${hex}"></span><span class="matrix-meta-tok">${cell.dataset.name}</span><span class="matrix-meta-val">${cell.dataset.copy}</span></span><span class="matrix-meta-hint">Click to copy</span>`;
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
