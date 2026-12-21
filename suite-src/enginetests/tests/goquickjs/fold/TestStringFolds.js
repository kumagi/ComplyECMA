/*---
description: go-quickjs TestStringFolds
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var out = [];
function id(v) { return v; }
function chk(name, a, b) { if (!(Object.is(a, b) && typeof a === typeof b)) out.push(name + ': ' + String(a) + ' / ' + String(b)); }
chk("\"a\" + \"b\"", "a" + "b", id("a") + "b");
chk("\"a\" + \"b\" + \"c\"", "a" + "b" + "c", id("a") + "b" + id("c"));
chk("\"\" + \"\"", "" + "", id("") + "");
chk("\"a\" + `b` + 'c'", "a" + `b` + 'c', id("a") + "b" + "c");
chk("id(1) + \"a\" + \"b\"", id(1) + "a" + "b", id(1) + id("a") + "b");
chk("id({ toString() { return \"o\"; }, valueOf() { return 7; } }) + \"a\" + \"b\"", id({ toString() { return "o"; }, valueOf() { return 7; } }) + "a" + "b", "7ab");
chk("\"\\uD800\" + \"\\uDC00\"", "\uD800" + "\uDC00", id("\uD800") + "\uDC00");
chk("(\"\\uD800\" + \"\\uDC00\").length", ("\uD800" + "\uDC00").length, 2);
chk("(\"\\uD800\" + \"\\uDC00\").codePointAt(0)", ("\uD800" + "\uDC00").codePointAt(0), 0x10000);
chk("(\"\\uD800\" + \"\\uDC00\") === \"\\u{10000}\"", ("\uD800" + "\uDC00") === "\u{10000}", true);
chk("\"\\uDC00\" + \"\\uD800\"", "\uDC00" + "\uD800", id("\uDC00") + "\uD800");
chk("(\"x\" + \"\\uD800\").length", ("x" + "\uD800").length, 2);
chk("\"x\" + -0", "x" + -0, "x0");
chk("\"x\" + 0.1", "x" + 0.1, "x0.1");
chk("\"x\" + 1e21", "x" + 1e21, "x1e+21");
chk("1 + \"a\"", 1 + "a", "1a");
chk("\"a\" + 1 + \"b\"", "a" + 1 + "b", "a1b");
function inner() {
chk("\"a\" + \"b\"", "a" + "b", id("a") + "b");
chk("\"a\" + \"b\" + \"c\"", "a" + "b" + "c", id("a") + "b" + id("c"));
chk("\"\" + \"\"", "" + "", id("") + "");
chk("\"a\" + `b` + 'c'", "a" + `b` + 'c', id("a") + "b" + "c");
chk("id(1) + \"a\" + \"b\"", id(1) + "a" + "b", id(1) + id("a") + "b");
chk("id({ toString() { return \"o\"; }, valueOf() { return 7; } }) + \"a\" + \"b\"", id({ toString() { return "o"; }, valueOf() { return 7; } }) + "a" + "b", "7ab");
chk("\"\\uD800\" + \"\\uDC00\"", "\uD800" + "\uDC00", id("\uD800") + "\uDC00");
chk("(\"\\uD800\" + \"\\uDC00\").length", ("\uD800" + "\uDC00").length, 2);
chk("(\"\\uD800\" + \"\\uDC00\").codePointAt(0)", ("\uD800" + "\uDC00").codePointAt(0), 0x10000);
chk("(\"\\uD800\" + \"\\uDC00\") === \"\\u{10000}\"", ("\uD800" + "\uDC00") === "\u{10000}", true);
chk("\"\\uDC00\" + \"\\uD800\"", "\uDC00" + "\uD800", id("\uDC00") + "\uD800");
chk("(\"x\" + \"\\uD800\").length", ("x" + "\uD800").length, 2);
chk("\"x\" + -0", "x" + -0, "x0");
chk("\"x\" + 0.1", "x" + 0.1, "x0.1");
chk("\"x\" + 1e21", "x" + 1e21, "x1e+21");
chk("1 + \"a\"", 1 + "a", "1a");
chk("\"a\" + 1 + \"b\"", "a" + 1 + "b", "a1b");
}
inner();

// Function's code is sloppy but for its own prologue, in every mode.
chk("prologue", Function('"a" + "b"; "use strict"; return this === undefined;')(), false);
chk("prologue joined", Function('"use" + " strict"; return this === undefined;')(), false);
chk("prologue kept", Function('"a"; "use strict"; return this === undefined;')(), true);

checkEval(out.join('|'), "");
});

testCase(1, function () {
'use strict';
var out = [];
function id(v) { return v; }
function chk(name, a, b) { if (!(Object.is(a, b) && typeof a === typeof b)) out.push(name + ': ' + String(a) + ' / ' + String(b)); }
chk("\"a\" + \"b\"", "a" + "b", id("a") + "b");
chk("\"a\" + \"b\" + \"c\"", "a" + "b" + "c", id("a") + "b" + id("c"));
chk("\"\" + \"\"", "" + "", id("") + "");
chk("\"a\" + `b` + 'c'", "a" + `b` + 'c', id("a") + "b" + "c");
chk("id(1) + \"a\" + \"b\"", id(1) + "a" + "b", id(1) + id("a") + "b");
chk("id({ toString() { return \"o\"; }, valueOf() { return 7; } }) + \"a\" + \"b\"", id({ toString() { return "o"; }, valueOf() { return 7; } }) + "a" + "b", "7ab");
chk("\"\\uD800\" + \"\\uDC00\"", "\uD800" + "\uDC00", id("\uD800") + "\uDC00");
chk("(\"\\uD800\" + \"\\uDC00\").length", ("\uD800" + "\uDC00").length, 2);
chk("(\"\\uD800\" + \"\\uDC00\").codePointAt(0)", ("\uD800" + "\uDC00").codePointAt(0), 0x10000);
chk("(\"\\uD800\" + \"\\uDC00\") === \"\\u{10000}\"", ("\uD800" + "\uDC00") === "\u{10000}", true);
chk("\"\\uDC00\" + \"\\uD800\"", "\uDC00" + "\uD800", id("\uDC00") + "\uD800");
chk("(\"x\" + \"\\uD800\").length", ("x" + "\uD800").length, 2);
chk("\"x\" + -0", "x" + -0, "x0");
chk("\"x\" + 0.1", "x" + 0.1, "x0.1");
chk("\"x\" + 1e21", "x" + 1e21, "x1e+21");
chk("1 + \"a\"", 1 + "a", "1a");
chk("\"a\" + 1 + \"b\"", "a" + 1 + "b", "a1b");
function inner() {
chk("\"a\" + \"b\"", "a" + "b", id("a") + "b");
chk("\"a\" + \"b\" + \"c\"", "a" + "b" + "c", id("a") + "b" + id("c"));
chk("\"\" + \"\"", "" + "", id("") + "");
chk("\"a\" + `b` + 'c'", "a" + `b` + 'c', id("a") + "b" + "c");
chk("id(1) + \"a\" + \"b\"", id(1) + "a" + "b", id(1) + id("a") + "b");
chk("id({ toString() { return \"o\"; }, valueOf() { return 7; } }) + \"a\" + \"b\"", id({ toString() { return "o"; }, valueOf() { return 7; } }) + "a" + "b", "7ab");
chk("\"\\uD800\" + \"\\uDC00\"", "\uD800" + "\uDC00", id("\uD800") + "\uDC00");
chk("(\"\\uD800\" + \"\\uDC00\").length", ("\uD800" + "\uDC00").length, 2);
chk("(\"\\uD800\" + \"\\uDC00\").codePointAt(0)", ("\uD800" + "\uDC00").codePointAt(0), 0x10000);
chk("(\"\\uD800\" + \"\\uDC00\") === \"\\u{10000}\"", ("\uD800" + "\uDC00") === "\u{10000}", true);
chk("\"\\uDC00\" + \"\\uD800\"", "\uDC00" + "\uD800", id("\uDC00") + "\uD800");
chk("(\"x\" + \"\\uD800\").length", ("x" + "\uD800").length, 2);
chk("\"x\" + -0", "x" + -0, "x0");
chk("\"x\" + 0.1", "x" + 0.1, "x0.1");
chk("\"x\" + 1e21", "x" + 1e21, "x1e+21");
chk("1 + \"a\"", 1 + "a", "1a");
chk("\"a\" + 1 + \"b\"", "a" + 1 + "b", "a1b");
}
inner();

// Function's code is sloppy but for its own prologue, in every mode.
chk("prologue", Function('"a" + "b"; "use strict"; return this === undefined;')(), false);
chk("prologue joined", Function('"use" + " strict"; return this === undefined;')(), false);
chk("prologue kept", Function('"a"; "use strict"; return this === undefined;')(), true);

checkEval(out.join('|'), "");
});

testCase(3, function () {
checkEval((function () { return eval("var out = [];\nfunction id(v) { return v; }\nfunction chk(name, a, b) { if (!(Object.is(a, b) && typeof a === typeof b)) out.push(name + ': ' + String(a) + ' / ' + String(b)); }\nchk(\"\\\"a\\\" + \\\"b\\\"\", \"a\" + \"b\", id(\"a\") + \"b\");\nchk(\"\\\"a\\\" + \\\"b\\\" + \\\"c\\\"\", \"a\" + \"b\" + \"c\", id(\"a\") + \"b\" + id(\"c\"));\nchk(\"\\\"\\\" + \\\"\\\"\", \"\" + \"\", id(\"\") + \"\");\nchk(\"\\\"a\\\" + `b` + 'c'\", \"a\" + `b` + 'c', id(\"a\") + \"b\" + \"c\");\nchk(\"id(1) + \\\"a\\\" + \\\"b\\\"\", id(1) + \"a\" + \"b\", id(1) + id(\"a\") + \"b\");\nchk(\"id({ toString() { return \\\"o\\\"; }, valueOf() { return 7; } }) + \\\"a\\\" + \\\"b\\\"\", id({ toString() { return \"o\"; }, valueOf() { return 7; } }) + \"a\" + \"b\", \"7ab\");\nchk(\"\\\"\\\\uD800\\\" + \\\"\\\\uDC00\\\"\", \"\\uD800\" + \"\\uDC00\", id(\"\\uD800\") + \"\\uDC00\");\nchk(\"(\\\"\\\\uD800\\\" + \\\"\\\\uDC00\\\").length\", (\"\\uD800\" + \"\\uDC00\").length, 2);\nchk(\"(\\\"\\\\uD800\\\" + \\\"\\\\uDC00\\\").codePointAt(0)\", (\"\\uD800\" + \"\\uDC00\").codePointAt(0), 0x10000);\nchk(\"(\\\"\\\\uD800\\\" + \\\"\\\\uDC00\\\") === \\\"\\\\u{10000}\\\"\", (\"\\uD800\" + \"\\uDC00\") === \"\\u{10000}\", true);\nchk(\"\\\"\\\\uDC00\\\" + \\\"\\\\uD800\\\"\", \"\\uDC00\" + \"\\uD800\", id(\"\\uDC00\") + \"\\uD800\");\nchk(\"(\\\"x\\\" + \\\"\\\\uD800\\\").length\", (\"x\" + \"\\uD800\").length, 2);\nchk(\"\\\"x\\\" + -0\", \"x\" + -0, \"x0\");\nchk(\"\\\"x\\\" + 0.1\", \"x\" + 0.1, \"x0.1\");\nchk(\"\\\"x\\\" + 1e21\", \"x\" + 1e21, \"x1e+21\");\nchk(\"1 + \\\"a\\\"\", 1 + \"a\", \"1a\");\nchk(\"\\\"a\\\" + 1 + \\\"b\\\"\", \"a\" + 1 + \"b\", \"a1b\");\nfunction inner() {\nchk(\"\\\"a\\\" + \\\"b\\\"\", \"a\" + \"b\", id(\"a\") + \"b\");\nchk(\"\\\"a\\\" + \\\"b\\\" + \\\"c\\\"\", \"a\" + \"b\" + \"c\", id(\"a\") + \"b\" + id(\"c\"));\nchk(\"\\\"\\\" + \\\"\\\"\", \"\" + \"\", id(\"\") + \"\");\nchk(\"\\\"a\\\" + `b` + 'c'\", \"a\" + `b` + 'c', id(\"a\") + \"b\" + \"c\");\nchk(\"id(1) + \\\"a\\\" + \\\"b\\\"\", id(1) + \"a\" + \"b\", id(1) + id(\"a\") + \"b\");\nchk(\"id({ toString() { return \\\"o\\\"; }, valueOf() { return 7; } }) + \\\"a\\\" + \\\"b\\\"\", id({ toString() { return \"o\"; }, valueOf() { return 7; } }) + \"a\" + \"b\", \"7ab\");\nchk(\"\\\"\\\\uD800\\\" + \\\"\\\\uDC00\\\"\", \"\\uD800\" + \"\\uDC00\", id(\"\\uD800\") + \"\\uDC00\");\nchk(\"(\\\"\\\\uD800\\\" + \\\"\\\\uDC00\\\").length\", (\"\\uD800\" + \"\\uDC00\").length, 2);\nchk(\"(\\\"\\\\uD800\\\" + \\\"\\\\uDC00\\\").codePointAt(0)\", (\"\\uD800\" + \"\\uDC00\").codePointAt(0), 0x10000);\nchk(\"(\\\"\\\\uD800\\\" + \\\"\\\\uDC00\\\") === \\\"\\\\u{10000}\\\"\", (\"\\uD800\" + \"\\uDC00\") === \"\\u{10000}\", true);\nchk(\"\\\"\\\\uDC00\\\" + \\\"\\\\uD800\\\"\", \"\\uDC00\" + \"\\uD800\", id(\"\\uDC00\") + \"\\uD800\");\nchk(\"(\\\"x\\\" + \\\"\\\\uD800\\\").length\", (\"x\" + \"\\uD800\").length, 2);\nchk(\"\\\"x\\\" + -0\", \"x\" + -0, \"x0\");\nchk(\"\\\"x\\\" + 0.1\", \"x\" + 0.1, \"x0.1\");\nchk(\"\\\"x\\\" + 1e21\", \"x\" + 1e21, \"x1e+21\");\nchk(\"1 + \\\"a\\\"\", 1 + \"a\", \"1a\");\nchk(\"\\\"a\\\" + 1 + \\\"b\\\"\", \"a\" + 1 + \"b\", \"a1b\");\n}\ninner();\n\n// Function's code is sloppy but for its own prologue, in every mode.\nchk(\"prologue\", Function('\"a\" + \"b\"; \"use strict\"; return this === undefined;')(), false);\nchk(\"prologue joined\", Function('\"use\" + \" strict\"; return this === undefined;')(), false);\nchk(\"prologue kept\", Function('\"a\"; \"use strict\"; return this === undefined;')(), true);\n\nout.join('|')"); })()
, "");
});

;__ce.end(undefined);
