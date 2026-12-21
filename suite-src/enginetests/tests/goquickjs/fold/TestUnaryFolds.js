/*---
description: go-quickjs TestUnaryFolds
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var out = [];
function id(v) { return v; }
function chk(name, a, b) { if (!(Object.is(a, b) && typeof a === typeof b)) out.push(name + ': ' + String(a) + ' / ' + String(b)); }
chk("!0", !0, !id(0));
chk("!1", !1, !id(1));
chk("!-0", !-0, !id(-0));
chk("!0.5", !0.5, !id(0.5));
chk("!\"\"", !"", !id(""));
chk("!\"a\"", !"a", !id("a"));
chk("!null", !null, !id(null));
chk("!true", !true, !id(true));
chk("!false", !false, !id(false));
chk("!0n", !0n, !id(0n));
chk("!1n", !1n, !id(1n));
chk("!0x0n", !0x0n, !id(0x0n));
chk("!0x10n", !0x10n, !id(0x10n));
chk("!!0", !!0, !!id(0));
chk("!!\"x\"", !!"x", !!id("x"));
chk("!!null", !!null, !!id(null));
chk("!void 0", !void 0, !(void id(0)));
chk("!typeof 1", !typeof 1, !typeof id(1));
chk("!-1", !-1, !-id(1));
chk("!(0/0)", !(0/0), !(id(0)/id(0)));
chk("typeof 1", typeof 1, typeof id(1));
chk("typeof \"s\"", typeof "s", typeof id("s"));
chk("typeof true", typeof true, typeof id(true));
chk("typeof null", typeof null, typeof id(null));
chk("typeof 1n", typeof 1n, typeof id(1n));
chk("typeof void 0", typeof void 0, typeof id(undefined));
chk("typeof !0", typeof !0, typeof !id(0));
chk("typeof -0", typeof -0, typeof -id(0));
chk("typeof typeof 1", typeof typeof 1, typeof typeof id(1));
chk("void 0", void 0, void id(0));
chk("void \"a\"", void "a", void id("a"));
chk("void 1n", void 1n, void id(1n));
chk("void !0", void !0, void !id(0));
chk("-0", -0, -id(0));
chk("-1", -1, -id(1));
chk("- -1", - -1, -(-id(1)));
chk("-(-0)", -(-0), -(-id(0)));
chk("-(1/0)", -(1/0), -(id(1)/id(0)));
chk("-1n", -1n, -id(1n));
chk("-0n", -0n, -id(0n));
chk("-0x10n", -0x10n, -id(0x10n));
chk("-(-5n)", -(-5n), -(-id(5n)));
chk("+1", +1, +id(1));
chk("+-0", +-0, +(-id(0)));
chk("+0.5", +0.5, +id(0.5));
chk("~0", ~0, ~id(0));
chk("~-1", ~-1, ~-id(1));
chk("~0.5", ~0.5, ~id(0.5));
chk("~4294967295", ~4294967295, ~id(4294967295));
chk("~(0/0)", ~(0/0), ~(id(0)/id(0)));
chk("!0 === true", !0 === true, true);
chk("typeof 1n === \"bigint\"", typeof 1n === "bigint", true);
chk("1 / -0", 1 / -0, -1/id(0));
chk("-0n === 0n", -0n === 0n, true);
function inner() {
chk("!0", !0, !id(0));
chk("!1", !1, !id(1));
chk("!-0", !-0, !id(-0));
chk("!0.5", !0.5, !id(0.5));
chk("!\"\"", !"", !id(""));
chk("!\"a\"", !"a", !id("a"));
chk("!null", !null, !id(null));
chk("!true", !true, !id(true));
chk("!false", !false, !id(false));
chk("!0n", !0n, !id(0n));
chk("!1n", !1n, !id(1n));
chk("!0x0n", !0x0n, !id(0x0n));
chk("!0x10n", !0x10n, !id(0x10n));
chk("!!0", !!0, !!id(0));
chk("!!\"x\"", !!"x", !!id("x"));
chk("!!null", !!null, !!id(null));
chk("!void 0", !void 0, !(void id(0)));
chk("!typeof 1", !typeof 1, !typeof id(1));
chk("!-1", !-1, !-id(1));
chk("!(0/0)", !(0/0), !(id(0)/id(0)));
chk("typeof 1", typeof 1, typeof id(1));
chk("typeof \"s\"", typeof "s", typeof id("s"));
chk("typeof true", typeof true, typeof id(true));
chk("typeof null", typeof null, typeof id(null));
chk("typeof 1n", typeof 1n, typeof id(1n));
chk("typeof void 0", typeof void 0, typeof id(undefined));
chk("typeof !0", typeof !0, typeof !id(0));
chk("typeof -0", typeof -0, typeof -id(0));
chk("typeof typeof 1", typeof typeof 1, typeof typeof id(1));
chk("void 0", void 0, void id(0));
chk("void \"a\"", void "a", void id("a"));
chk("void 1n", void 1n, void id(1n));
chk("void !0", void !0, void !id(0));
chk("-0", -0, -id(0));
chk("-1", -1, -id(1));
chk("- -1", - -1, -(-id(1)));
chk("-(-0)", -(-0), -(-id(0)));
chk("-(1/0)", -(1/0), -(id(1)/id(0)));
chk("-1n", -1n, -id(1n));
chk("-0n", -0n, -id(0n));
chk("-0x10n", -0x10n, -id(0x10n));
chk("-(-5n)", -(-5n), -(-id(5n)));
chk("+1", +1, +id(1));
chk("+-0", +-0, +(-id(0)));
chk("+0.5", +0.5, +id(0.5));
chk("~0", ~0, ~id(0));
chk("~-1", ~-1, ~-id(1));
chk("~0.5", ~0.5, ~id(0.5));
chk("~4294967295", ~4294967295, ~id(4294967295));
chk("~(0/0)", ~(0/0), ~(id(0)/id(0)));
chk("!0 === true", !0 === true, true);
chk("typeof 1n === \"bigint\"", typeof 1n === "bigint", true);
chk("1 / -0", 1 / -0, -1/id(0));
chk("-0n === 0n", -0n === 0n, true);
}
inner();

// What a binding may shadow is not folded.
(function (undefined, NaN, Infinity) {
	chk("shadowed", [!undefined, typeof NaN, -Infinity, String(void undefined)].join(), "false,string,-2,undefined");
})(1, "s", 2);
// + of a BigInt throws, and is not folded.
try { +1n; out.push("+1n folded"); } catch (e) { if (!(e instanceof TypeError)) out.push("+1n: " + e); }
// Constant tests.
var s = "";
if (!0) s += "a"; if ("") s += "b"; if (null) s += "c"; if (0n) s += "d"; if (!0n) s += "e";
if (typeof 1) s += "f"; if (void 0) s += "g"; s += !1 ? "h" : "i"; while (!1) s += "j";
for (; 0;) s += "k"; do s += "l"; while (!1); if (1 - 1) s += "m"; if (2 ** -1) s += "n";
s += (!0 && "o") + (0 || "p") + (null ?? "q") + (!1 ? "r" : "t");
chk("tests", s, "aefilnopqt");

checkEval(out.join('|'), "");
});

testCase(1, function () {
'use strict';
var out = [];
function id(v) { return v; }
function chk(name, a, b) { if (!(Object.is(a, b) && typeof a === typeof b)) out.push(name + ': ' + String(a) + ' / ' + String(b)); }
chk("!0", !0, !id(0));
chk("!1", !1, !id(1));
chk("!-0", !-0, !id(-0));
chk("!0.5", !0.5, !id(0.5));
chk("!\"\"", !"", !id(""));
chk("!\"a\"", !"a", !id("a"));
chk("!null", !null, !id(null));
chk("!true", !true, !id(true));
chk("!false", !false, !id(false));
chk("!0n", !0n, !id(0n));
chk("!1n", !1n, !id(1n));
chk("!0x0n", !0x0n, !id(0x0n));
chk("!0x10n", !0x10n, !id(0x10n));
chk("!!0", !!0, !!id(0));
chk("!!\"x\"", !!"x", !!id("x"));
chk("!!null", !!null, !!id(null));
chk("!void 0", !void 0, !(void id(0)));
chk("!typeof 1", !typeof 1, !typeof id(1));
chk("!-1", !-1, !-id(1));
chk("!(0/0)", !(0/0), !(id(0)/id(0)));
chk("typeof 1", typeof 1, typeof id(1));
chk("typeof \"s\"", typeof "s", typeof id("s"));
chk("typeof true", typeof true, typeof id(true));
chk("typeof null", typeof null, typeof id(null));
chk("typeof 1n", typeof 1n, typeof id(1n));
chk("typeof void 0", typeof void 0, typeof id(undefined));
chk("typeof !0", typeof !0, typeof !id(0));
chk("typeof -0", typeof -0, typeof -id(0));
chk("typeof typeof 1", typeof typeof 1, typeof typeof id(1));
chk("void 0", void 0, void id(0));
chk("void \"a\"", void "a", void id("a"));
chk("void 1n", void 1n, void id(1n));
chk("void !0", void !0, void !id(0));
chk("-0", -0, -id(0));
chk("-1", -1, -id(1));
chk("- -1", - -1, -(-id(1)));
chk("-(-0)", -(-0), -(-id(0)));
chk("-(1/0)", -(1/0), -(id(1)/id(0)));
chk("-1n", -1n, -id(1n));
chk("-0n", -0n, -id(0n));
chk("-0x10n", -0x10n, -id(0x10n));
chk("-(-5n)", -(-5n), -(-id(5n)));
chk("+1", +1, +id(1));
chk("+-0", +-0, +(-id(0)));
chk("+0.5", +0.5, +id(0.5));
chk("~0", ~0, ~id(0));
chk("~-1", ~-1, ~-id(1));
chk("~0.5", ~0.5, ~id(0.5));
chk("~4294967295", ~4294967295, ~id(4294967295));
chk("~(0/0)", ~(0/0), ~(id(0)/id(0)));
chk("!0 === true", !0 === true, true);
chk("typeof 1n === \"bigint\"", typeof 1n === "bigint", true);
chk("1 / -0", 1 / -0, -1/id(0));
chk("-0n === 0n", -0n === 0n, true);
function inner() {
chk("!0", !0, !id(0));
chk("!1", !1, !id(1));
chk("!-0", !-0, !id(-0));
chk("!0.5", !0.5, !id(0.5));
chk("!\"\"", !"", !id(""));
chk("!\"a\"", !"a", !id("a"));
chk("!null", !null, !id(null));
chk("!true", !true, !id(true));
chk("!false", !false, !id(false));
chk("!0n", !0n, !id(0n));
chk("!1n", !1n, !id(1n));
chk("!0x0n", !0x0n, !id(0x0n));
chk("!0x10n", !0x10n, !id(0x10n));
chk("!!0", !!0, !!id(0));
chk("!!\"x\"", !!"x", !!id("x"));
chk("!!null", !!null, !!id(null));
chk("!void 0", !void 0, !(void id(0)));
chk("!typeof 1", !typeof 1, !typeof id(1));
chk("!-1", !-1, !-id(1));
chk("!(0/0)", !(0/0), !(id(0)/id(0)));
chk("typeof 1", typeof 1, typeof id(1));
chk("typeof \"s\"", typeof "s", typeof id("s"));
chk("typeof true", typeof true, typeof id(true));
chk("typeof null", typeof null, typeof id(null));
chk("typeof 1n", typeof 1n, typeof id(1n));
chk("typeof void 0", typeof void 0, typeof id(undefined));
chk("typeof !0", typeof !0, typeof !id(0));
chk("typeof -0", typeof -0, typeof -id(0));
chk("typeof typeof 1", typeof typeof 1, typeof typeof id(1));
chk("void 0", void 0, void id(0));
chk("void \"a\"", void "a", void id("a"));
chk("void 1n", void 1n, void id(1n));
chk("void !0", void !0, void !id(0));
chk("-0", -0, -id(0));
chk("-1", -1, -id(1));
chk("- -1", - -1, -(-id(1)));
chk("-(-0)", -(-0), -(-id(0)));
chk("-(1/0)", -(1/0), -(id(1)/id(0)));
chk("-1n", -1n, -id(1n));
chk("-0n", -0n, -id(0n));
chk("-0x10n", -0x10n, -id(0x10n));
chk("-(-5n)", -(-5n), -(-id(5n)));
chk("+1", +1, +id(1));
chk("+-0", +-0, +(-id(0)));
chk("+0.5", +0.5, +id(0.5));
chk("~0", ~0, ~id(0));
chk("~-1", ~-1, ~-id(1));
chk("~0.5", ~0.5, ~id(0.5));
chk("~4294967295", ~4294967295, ~id(4294967295));
chk("~(0/0)", ~(0/0), ~(id(0)/id(0)));
chk("!0 === true", !0 === true, true);
chk("typeof 1n === \"bigint\"", typeof 1n === "bigint", true);
chk("1 / -0", 1 / -0, -1/id(0));
chk("-0n === 0n", -0n === 0n, true);
}
inner();

// What a binding may shadow is not folded.
(function (undefined, NaN, Infinity) {
	chk("shadowed", [!undefined, typeof NaN, -Infinity, String(void undefined)].join(), "false,string,-2,undefined");
})(1, "s", 2);
// + of a BigInt throws, and is not folded.
try { +1n; out.push("+1n folded"); } catch (e) { if (!(e instanceof TypeError)) out.push("+1n: " + e); }
// Constant tests.
var s = "";
if (!0) s += "a"; if ("") s += "b"; if (null) s += "c"; if (0n) s += "d"; if (!0n) s += "e";
if (typeof 1) s += "f"; if (void 0) s += "g"; s += !1 ? "h" : "i"; while (!1) s += "j";
for (; 0;) s += "k"; do s += "l"; while (!1); if (1 - 1) s += "m"; if (2 ** -1) s += "n";
s += (!0 && "o") + (0 || "p") + (null ?? "q") + (!1 ? "r" : "t");
chk("tests", s, "aefilnopqt");

checkEval(out.join('|'), "");
});

testCase(3, function () {
checkEval((function () { return eval("var out = [];\nfunction id(v) { return v; }\nfunction chk(name, a, b) { if (!(Object.is(a, b) && typeof a === typeof b)) out.push(name + ': ' + String(a) + ' / ' + String(b)); }\nchk(\"!0\", !0, !id(0));\nchk(\"!1\", !1, !id(1));\nchk(\"!-0\", !-0, !id(-0));\nchk(\"!0.5\", !0.5, !id(0.5));\nchk(\"!\\\"\\\"\", !\"\", !id(\"\"));\nchk(\"!\\\"a\\\"\", !\"a\", !id(\"a\"));\nchk(\"!null\", !null, !id(null));\nchk(\"!true\", !true, !id(true));\nchk(\"!false\", !false, !id(false));\nchk(\"!0n\", !0n, !id(0n));\nchk(\"!1n\", !1n, !id(1n));\nchk(\"!0x0n\", !0x0n, !id(0x0n));\nchk(\"!0x10n\", !0x10n, !id(0x10n));\nchk(\"!!0\", !!0, !!id(0));\nchk(\"!!\\\"x\\\"\", !!\"x\", !!id(\"x\"));\nchk(\"!!null\", !!null, !!id(null));\nchk(\"!void 0\", !void 0, !(void id(0)));\nchk(\"!typeof 1\", !typeof 1, !typeof id(1));\nchk(\"!-1\", !-1, !-id(1));\nchk(\"!(0/0)\", !(0/0), !(id(0)/id(0)));\nchk(\"typeof 1\", typeof 1, typeof id(1));\nchk(\"typeof \\\"s\\\"\", typeof \"s\", typeof id(\"s\"));\nchk(\"typeof true\", typeof true, typeof id(true));\nchk(\"typeof null\", typeof null, typeof id(null));\nchk(\"typeof 1n\", typeof 1n, typeof id(1n));\nchk(\"typeof void 0\", typeof void 0, typeof id(undefined));\nchk(\"typeof !0\", typeof !0, typeof !id(0));\nchk(\"typeof -0\", typeof -0, typeof -id(0));\nchk(\"typeof typeof 1\", typeof typeof 1, typeof typeof id(1));\nchk(\"void 0\", void 0, void id(0));\nchk(\"void \\\"a\\\"\", void \"a\", void id(\"a\"));\nchk(\"void 1n\", void 1n, void id(1n));\nchk(\"void !0\", void !0, void !id(0));\nchk(\"-0\", -0, -id(0));\nchk(\"-1\", -1, -id(1));\nchk(\"- -1\", - -1, -(-id(1)));\nchk(\"-(-0)\", -(-0), -(-id(0)));\nchk(\"-(1/0)\", -(1/0), -(id(1)/id(0)));\nchk(\"-1n\", -1n, -id(1n));\nchk(\"-0n\", -0n, -id(0n));\nchk(\"-0x10n\", -0x10n, -id(0x10n));\nchk(\"-(-5n)\", -(-5n), -(-id(5n)));\nchk(\"+1\", +1, +id(1));\nchk(\"+-0\", +-0, +(-id(0)));\nchk(\"+0.5\", +0.5, +id(0.5));\nchk(\"~0\", ~0, ~id(0));\nchk(\"~-1\", ~-1, ~-id(1));\nchk(\"~0.5\", ~0.5, ~id(0.5));\nchk(\"~4294967295\", ~4294967295, ~id(4294967295));\nchk(\"~(0/0)\", ~(0/0), ~(id(0)/id(0)));\nchk(\"!0 === true\", !0 === true, true);\nchk(\"typeof 1n === \\\"bigint\\\"\", typeof 1n === \"bigint\", true);\nchk(\"1 / -0\", 1 / -0, -1/id(0));\nchk(\"-0n === 0n\", -0n === 0n, true);\nfunction inner() {\nchk(\"!0\", !0, !id(0));\nchk(\"!1\", !1, !id(1));\nchk(\"!-0\", !-0, !id(-0));\nchk(\"!0.5\", !0.5, !id(0.5));\nchk(\"!\\\"\\\"\", !\"\", !id(\"\"));\nchk(\"!\\\"a\\\"\", !\"a\", !id(\"a\"));\nchk(\"!null\", !null, !id(null));\nchk(\"!true\", !true, !id(true));\nchk(\"!false\", !false, !id(false));\nchk(\"!0n\", !0n, !id(0n));\nchk(\"!1n\", !1n, !id(1n));\nchk(\"!0x0n\", !0x0n, !id(0x0n));\nchk(\"!0x10n\", !0x10n, !id(0x10n));\nchk(\"!!0\", !!0, !!id(0));\nchk(\"!!\\\"x\\\"\", !!\"x\", !!id(\"x\"));\nchk(\"!!null\", !!null, !!id(null));\nchk(\"!void 0\", !void 0, !(void id(0)));\nchk(\"!typeof 1\", !typeof 1, !typeof id(1));\nchk(\"!-1\", !-1, !-id(1));\nchk(\"!(0/0)\", !(0/0), !(id(0)/id(0)));\nchk(\"typeof 1\", typeof 1, typeof id(1));\nchk(\"typeof \\\"s\\\"\", typeof \"s\", typeof id(\"s\"));\nchk(\"typeof true\", typeof true, typeof id(true));\nchk(\"typeof null\", typeof null, typeof id(null));\nchk(\"typeof 1n\", typeof 1n, typeof id(1n));\nchk(\"typeof void 0\", typeof void 0, typeof id(undefined));\nchk(\"typeof !0\", typeof !0, typeof !id(0));\nchk(\"typeof -0\", typeof -0, typeof -id(0));\nchk(\"typeof typeof 1\", typeof typeof 1, typeof typeof id(1));\nchk(\"void 0\", void 0, void id(0));\nchk(\"void \\\"a\\\"\", void \"a\", void id(\"a\"));\nchk(\"void 1n\", void 1n, void id(1n));\nchk(\"void !0\", void !0, void !id(0));\nchk(\"-0\", -0, -id(0));\nchk(\"-1\", -1, -id(1));\nchk(\"- -1\", - -1, -(-id(1)));\nchk(\"-(-0)\", -(-0), -(-id(0)));\nchk(\"-(1/0)\", -(1/0), -(id(1)/id(0)));\nchk(\"-1n\", -1n, -id(1n));\nchk(\"-0n\", -0n, -id(0n));\nchk(\"-0x10n\", -0x10n, -id(0x10n));\nchk(\"-(-5n)\", -(-5n), -(-id(5n)));\nchk(\"+1\", +1, +id(1));\nchk(\"+-0\", +-0, +(-id(0)));\nchk(\"+0.5\", +0.5, +id(0.5));\nchk(\"~0\", ~0, ~id(0));\nchk(\"~-1\", ~-1, ~-id(1));\nchk(\"~0.5\", ~0.5, ~id(0.5));\nchk(\"~4294967295\", ~4294967295, ~id(4294967295));\nchk(\"~(0/0)\", ~(0/0), ~(id(0)/id(0)));\nchk(\"!0 === true\", !0 === true, true);\nchk(\"typeof 1n === \\\"bigint\\\"\", typeof 1n === \"bigint\", true);\nchk(\"1 / -0\", 1 / -0, -1/id(0));\nchk(\"-0n === 0n\", -0n === 0n, true);\n}\ninner();\n\n// What a binding may shadow is not folded.\n(function (undefined, NaN, Infinity) {\n\tchk(\"shadowed\", [!undefined, typeof NaN, -Infinity, String(void undefined)].join(), \"false,string,-2,undefined\");\n})(1, \"s\", 2);\n// + of a BigInt throws, and is not folded.\ntry { +1n; out.push(\"+1n folded\"); } catch (e) { if (!(e instanceof TypeError)) out.push(\"+1n: \" + e); }\n// Constant tests.\nvar s = \"\";\nif (!0) s += \"a\"; if (\"\") s += \"b\"; if (null) s += \"c\"; if (0n) s += \"d\"; if (!0n) s += \"e\";\nif (typeof 1) s += \"f\"; if (void 0) s += \"g\"; s += !1 ? \"h\" : \"i\"; while (!1) s += \"j\";\nfor (; 0;) s += \"k\"; do s += \"l\"; while (!1); if (1 - 1) s += \"m\"; if (2 ** -1) s += \"n\";\ns += (!0 && \"o\") + (0 || \"p\") + (null ?? \"q\") + (!1 ? \"r\" : \"t\");\nchk(\"tests\", s, \"aefilnopqt\");\n\nout.join('|')"); })()
, "");
});

;__ce.end(undefined);
