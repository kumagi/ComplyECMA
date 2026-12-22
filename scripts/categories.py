"""categories.py — sorts the stress tests (everything but test262) by what they test.

A test that checks nothing and only has to finish is a crash regression. Every
other test goes to the topic with the most evidence: words in its path and
description, and constructs in its source. Run this file to see the counts and
a random sample: python3 scripts/categories.py [sample size]
"""
import re

# (id, name, description), grouped by family; pages and the dot field use this order
FAMILIES = [
    ("Language", [
        ("syntax", "Syntax & early errors", "What parses, what must not, and strict mode."),
        ("scope", "Scope & eval", "let, const and var, closures, eval, with and the global object."),
        ("functions", "Functions & classes", "Calls, arguments, arrows, constructors, classes and super."),
        ("control", "Operators & control flow", "Expressions, conversions, loops, switch and exceptions."),
    ]),
    ("Values", [
        ("numbers", "Numbers & Math", "Arithmetic, bit operations, number formatting, Math and BigInt."),
        ("strings", "Strings & JSON", "String methods, Unicode, templates, JSON and source text."),
        ("regexp", "Regular expressions", "Pattern syntax, matching, lastIndex and replace."),
        ("arrays", "Arrays & buffers", "Array methods, holes, typed arrays, ArrayBuffer and DataView."),
    ]),
    ("Objects", [
        ("objects", "Object model", "Properties, prototypes, accessors, freezing and enumeration."),
        ("proxies", "Proxies & reflection", "Proxy traps, their invariants and Reflect."),
        ("collections", "Maps, sets & symbols", "Map, Set, their weak versions and Symbol."),
    ]),
    ("Time & place", [
        ("iterators", "Iterators & generators", "for-of, spread, destructuring and generator functions."),
        ("async", "Promises & async", "Promise jobs, async functions, Atomics and shared memory."),
        ("modules", "Modules & realms", "import and export, dynamic import and separate global objects."),
        ("dates", "Dates & Intl", "Date, Temporal, time zones, calendars and locales."),
    ]),
    ("Survival", [
        ("crash", "Crash regressions", "Scripts that once broke an engine. They check nothing; they only have to finish."),
    ]),
]
CATEGORIES = [c for _f, cs in FAMILIES for c in cs]

# topic -> [(category, words in the path or description, constructs in the source, weight of one construct)]
# Constructs that turn up in every kind of test (try, function, throw) weigh little.
_TOPICS = [
    ("dates", r"intl|date(?!d)|temporal|time-?zone|locale|calendar",
     r"\bIntl\.|\bTemporal\.|\bnew Date\b|\bDate\.(?:UTC|parse|prototype|now)|toLocale\w*String|"
     r"\.[gs]et(?:UTC)?(?:Hours|FullYear|Month|Minutes|Date|Day|TimezoneOffset)\b", 1.6),
    ("regexp", r"regexp?(?!ress)|lastindex|lookbehind|named-?captures?",
     r"\bRegExp\b|\.(?:exec|matchAll)\(|\.(?:replace|split|match|search)\(/|lastIndex|"
     r"[=(,:] */[^/*\s][^\n/]*/[dgimsuvy]*\s*[;.,)]", 1.3),
    ("async", r"promise|async|await|atomics|shared-?array|microtask|worker",
     r"\bPromise\b|\basync\b|\bawait\b|\bAtomics\.|SharedArrayBuffer", 1.5),
    ("iterators", r"generator|iterat|for-?of|yield|spread|destruct|for-?in(?![a-z])",
     r"function\s*\*|\byield\b|Symbol\.iterator|\bfor\s*\([^;)]*\bof\b|\.next\(|\[\.\.\.|"
     r"\bfor\s*(?:each\s*)?\((?:var |let |const )?\w+ in\b|(?:var|let|const)\s*[\[{][^=;]*[\]}]\s*=", 1),
    ("modules", r"module|import|(?<![a-z])export|realm|cross-?global",
     r"^\s*(?:import|export)\b|\bimport\(|createRealm|evalScript|newGlobal|evalcx|\bRealm\.", 1.4),
    ("proxies", r"proxy|proxies|reflect|membrane", r"\bnew Proxy\b|\bProxy\.|\bReflect\.\w+", 1.8),
    ("objects", r"propert|prototype|getter|setter|accessor|descriptor|freeze|frozen|seal|enumerat|bi-object|/object|delete",
     r"definePropert(?:y|ies)|getOwnProperty\w+|__proto__|setPrototypeOf|getPrototypeOf|isPrototypeOf|propertyIsEnumerable|"
     r"Object\.(?:freeze|seal|preventExtensions|create|keys|assign|entries|is\w+)|\b[gs]et \w+\(|hasOwnProperty|"
     r"__(?:define|lookup)[GS]etter__|\bdelete ", .8),
    ("functions", r"class(?!-?atom)|super|constructor|arrow|function|new-?target|bind|rest-?param|default-?param|tail-?call|argument|(?<![a-z])call",
     r"\bclass\b|\bsuper\b|new\.target|=>|\barguments\b|\.(?:apply|call|bind)\(|\bextends\b", .5),
    ("scope", r"scope|(?<![a-z])let(?![a-z])|const(?![a-z])|tdz|hoist|closure|captured|eval|(?<![a-z])with(?![a-z])|lexical|global-?var|upvar|bindings",
     r"\beval\(|\bwith\s*\(|\bnew Function\(|ReferenceError", .9),
    ("arrays", r"typed-?array|arraybuffer|dataview|buffer",
     r"\b(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array\b|Float(?:16|32|64)Array|Big(?:Uint|Int)64Array|\bArrayBuffer\b|\bDataView\b", 1.5),
    ("arrays", r"array|(?<![a-z])sort|splice|slice|concat",
     r"\bnew Array\b|\bArray\.\w+|\.(?:push|pop|shift|unshift|splice|slice|concat|sort|reverse|includes|map|filter|"
     r"reduce|forEach|every|some|join|fill|flat|find|copyWithin)\(|\w\[\w+\] = ", .7),
    ("strings", r"json|to-?string|to-?source|string|unicode|utf|surrogate|(?<![a-z])uri|escape|template|(?<![a-z])char|wtf",
     r"\bJSON\.\w+|toSource\(|uneval\(|Function\.prototype\.toString|\bString\b|\.(?:charAt|charCodeAt|codePointAt|substring|substr|"
     r"toUpperCase|toLowerCase|trim\w*|padStart|padEnd|normalize|repeat|startsWith|endsWith|localeCompare)\(|"
     r"(?:en|de)codeURI|\\u[0-9a-fD{]", .8),
    ("numbers", r"number|math|bigint|float|double|(?<![a-z])int(?:eger|32)?(?![a-z])|(?<![a-z])nan|zero|arith|(?<![a-z])mod(?![a-z])|bitwise|numconv",
     r"\bMath\.\w+|\bNumber\b|\bNaN\b|\bInfinity\b|\bBigInt\b|\b\d+n\b|parseInt|parseFloat|toFixed|toPrecision|toExponential|"
     r"toString\(\d+\)|>>>|<<|0x[0-9a-fA-F]+|1 ?/ ?-?0", .7),
    ("collections", r"collection|weak|(?<![a-z])map|(?<![a-z])set(?![a-z])|symbol|finaliz",
     r"\bnew (?:Weak)?(?:Map|Set|Ref)\b|(?:Map|Set)\.prototype|\bSymbol\b", 1.2),
    ("syntax", r"syntax|pars(?:e|er|ing)(?![a-z])|grammar|(?<![a-z])lex(?![a-z])|early-?err|strict|comment|asi(?![a-z])|keyword|reserved|token|semicolon|octal",
     r"SyntaxError|[\"']use strict[\"']", 1.4),
    ("control", r"switch|loop|while|break|continue|conditional|compar|equal|operator|expression|statement|/expr|/stmt|/conv|truthi|"
     r"typeof|logical|assign|branch|label|if-?else|exception|throw|catch|finally|increment|decrement|instanceof",
     r"\bswitch\b|\bwhile\b|\bdo\b|\binstanceof\b|valueOf|toPrimitive|\?\?|\?\.|\bvoid 0|\btry\b|\bfinally\b|\bthrow\b|"
     r"\+\+|--|\btypeof\b", .35),
]
_TOPICS = [(c, re.compile(w, re.I), re.compile(s, re.M), k) for c, w, s, k in _TOPICS]
PATH, DIR, DESC, CAP = 5, 4, 3, 8   # weights of a word in the path, more if in a directory, or in the description; most a construct can add
HEAD = 8000                     # a long test shows its topic in the first characters

# Directories that say where a test comes from, not what it is about.
_DIRS = re.compile(r"^(?:v8|spidermonkey(?:-jit)?|jerryscript|duktape|goquickjs|lumen|jillclimb|graaljs|nova|quickjs|rhino|v7)/"
                   r"(?:(?:regress|basic|tests|ecma\w*|js1_\w+|auto-regress|quickjs|jit|bug|dev|harmony|misc|es\d+|es\.next)/)*")
_NAME = re.compile(r"regress(?:ion)?(?:-test)?(?:-(?:crbug|issue|bug|cr|v8))?[-_]?\d+|\.js$|(?<![a-z])tests?(?![a-z])|\bbug-?\d+", re.I)
_COMMENT = re.compile(r"/\*.*?\*/|^\s*//[^\n]*$", re.S | re.M)
# What test shells print about themselves is no evidence of a topic.
_CHATTER = re.compile(r"^.*\b(?:BUGNUMBER|VERSION|SECTION|TITLE|printBugNumber|printStatus|writeHeaderToLog|startTest|enterFunc|exitFunc)\b.*$|"
                      r"^\s*(?:var |let )?(?:actual|expect|summary) *=[^\n]*$|\b(?:gc|gczeal|jit|quit)\([^)]*\);?", re.M)
_SUMMARY = re.compile(r"(?:summary|TITLE) *= *([\"'])(.{8,200}?)\1")
_CHECK = re.compile(r"\bassert\w*\s*[.(]|reportCompare|TestCase|\bprint\w*\s*\(|console\.log|\$ERROR|\$DONE|should\w+\(|\bthrow\b|"
                    r"\b(?:check|test|expect|compare|verify|fail|is|eq|ok)\w*\s*\(|The test must print|__ce\.(?!end)", re.I)


def classify(path, desc, code):
    """The category id of one test."""
    code = code[:HEAD] + code[HEAD:][-400:]
    if not _CHECK.search(_COMMENT.sub("", code).replace("__ce.end(undefined)", "")):
        return "crash"
    m = _SUMMARY.search(code)
    desc = f"{desc} {m.group(2) if m else ''}"
    src = _CHATTER.sub("", _COMMENT.sub("", code))
    name = "/" + _NAME.sub("", _DIRS.sub("", path))
    name = re.sub(r"(?<=[a-z])(?=[A-Z])", "-", name)    # testIncDec -> test-Inc-Dec
    folder = name.rpartition("/")[0]                    # its authors' own sorting
    long = max(1, src.count("\n") / 40) ** .5           # long tests touch everything
    score = {}
    for cat, words, constructs, weight in _TOPICS:
        v = min(len(constructs.findall(src)) / long, CAP) * weight
        v += PATH * bool(words.search(name)) + DIR * bool(words.search(folder)) + DESC * bool(words.search(desc))
        score[cat] = max(score.get(cat, 0), v)
    best = max(score, key=score.get)
    return best if score[best] else "control"       # plain statements and expressions


if __name__ == "__main__":
    import random
    import sys
    from collections import Counter
    import gen_report
    meta = gen_report.load_corpus_meta()
    cat = {k: classify(k.partition(":")[2], m["d"], m["c"]) for k, m in meta.items()}
    n = Counter(cat.values())
    for c, name, _d in CATEGORIES:
        print(f"{n[c]:6} {name}")
    for k in random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 0).sample(sorted(cat), int(sys.argv[1]) if len(sys.argv) > 1 else 0):
        c = "\n".join(l for l in _CHATTER.sub("", _COMMENT.sub("", meta[k]["c"])).split("\n") if l.strip())
        print(f"\n=== [{cat[k]}] {k}  {meta[k]['d'][:100]}\n{c[:230]}")
