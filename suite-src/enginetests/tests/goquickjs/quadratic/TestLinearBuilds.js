/*---
description: go-quickjs TestLinearBuilds
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("{ let s = \"\";\n\t\t\tfor (let i = 0; i < 1250; i++) { s += \"\\uD83D\"; s += \"\\uDE00\"; }\n\t\t\t[s.length, s === \"\\u{1F600}\".repeat(1250), s.codePointAt(2498).toString(16)].join() }"), "2500,true,1f600");
});

testCase(1, function () {
{ let s = "";
			for (let i = 0; i < 1250; i++) { s += "\uD83D"; s += "\uDE00"; }
			[s.length, s === "\u{1F600}".repeat(1250), s.codePointAt(2498).toString(16)].join() }
;
{ let s = "";
			for (let i = 0; i < 20000; i++) { s += "\uD83D"; s += "\uDE00"; }
			[s.length, s === "\u{1F600}".repeat(20000), s.codePointAt(39998).toString(16)].join() }
;
{ let s = "";
			for (let i = 0; i < 20000; i++) { s += "\uD83D"; s += "\uDE00"; }
			[s.length, s === "\u{1F600}".repeat(20000), s.codePointAt(39998).toString(16)].join() }
;
{ let s = "";
			for (let i = 0; i < 40000; i++) { s += "\uD83D"; s += "\uDE00"; }
			[s.length, s === "\u{1F600}".repeat(40000), s.codePointAt(79998).toString(16)].join() }
;
checkEval((0, eval)("{ let s = \"\";\n\t\t\tfor (let i = 0; i < 40000; i++) { s += \"\\uD83D\"; s += \"\\uDE00\"; }\n\t\t\t[s.length, s === \"\\u{1F600}\".repeat(40000), s.codePointAt(79998).toString(16)].join() }"), "80000,true,1f600");
});

testCase(2, function () {
checkEval((0, eval)("{ let f = function g() {};\n\t\t\tfor (let i = 0; i < 312; i++) f = f.bind();\n\t\t\t[f.name.length, f.name.startsWith(\"bound bound \"), f.name.endsWith(\"bound g\")].join() }"), "1873,true,true");
});

testCase(3, function () {
{ let f = function g() {};
			for (let i = 0; i < 312; i++) f = f.bind();
			[f.name.length, f.name.startsWith("bound bound "), f.name.endsWith("bound g")].join() }
;
{ let f = function g() {};
			for (let i = 0; i < 5000; i++) f = f.bind();
			[f.name.length, f.name.startsWith("bound bound "), f.name.endsWith("bound g")].join() }
;
{ let f = function g() {};
			for (let i = 0; i < 5000; i++) f = f.bind();
			[f.name.length, f.name.startsWith("bound bound "), f.name.endsWith("bound g")].join() }
;
{ let f = function g() {};
			for (let i = 0; i < 10000; i++) f = f.bind();
			[f.name.length, f.name.startsWith("bound bound "), f.name.endsWith("bound g")].join() }
;
checkEval((0, eval)("{ let f = function g() {};\n\t\t\tfor (let i = 0; i < 10000; i++) f = f.bind();\n\t\t\t[f.name.length, f.name.startsWith(\"bound bound \"), f.name.endsWith(\"bound g\")].join() }"), "60001,true,true");
});

testCase(4, function () {
checkEval(new Intl.ListFormat("en").format(Array(1250).fill("x")).length, "3752");
});

testCase(5, function () {
new Intl.ListFormat("en").format(Array(1250).fill("x")).length
;
checkEval(new Intl.ListFormat("en").format(Array(20000).fill("x")).length, "60002");
checkEval(new Intl.ListFormat("en").format(Array(20000).fill("x")).length, "60002");
checkEval(new Intl.ListFormat("en").format(Array(40000).fill("x")).length, "120002");
checkEval(new Intl.ListFormat("en").format(Array(40000).fill("x")).length, "120002");
});

testCase(6, function () {
checkEval((0, eval)("{ const s = \"สวัสดีครับ\".repeat(125);\n\t\t\tconst segs = new Intl.Segmenter(\"th\", {granularity: \"word\"}).segment(s);\n\t\t\tlet n = 0;\n\t\t\tfor (let i = 0; i < s.length; i += 5) n += segs.containing(i).segment.length > 0;\n\t\t\t[n, [...segs].length >= 125].join() }"), "250,true");
});

;__ce.end(undefined);
