/*---
description: go-quickjs TestRegExpsShareCompiledPatterns
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var e = /q/; e.exec = function (s) { return null }; checkEval("q".replace(e, "Z") + " " + /q/.test("q"), "q true");
});

testCase(1, function () {
function F() {} var B = F.bind(null).bind(null); checkEval([new F() instanceof B, {} instanceof B, [] instanceof Array].join(), "true,false,true");
});

testCase(2, function () {
for (var i = 0, n = 0; i < 300; i++) if (new RegExp("p" + (i % 5)).test("p" + (i % 5))) n++; checkEval(n, "300");
});

testCase(3, function () {
checkEval([/a/.source === /a/.source, new RegExp("").source, /\//.source].join(" ")
, "true (?:) \\/");
});

testCase(4, function () {
var a = /a/g, b = /a/g; a.lastIndex = 1; b.test("aa"); checkEval(JSON.stringify([a.lastIndex, b.lastIndex]), "[1,1]");
});

testCase(5, function () {
var c = /x/, d = /x/; c.compile("y"); checkEval(JSON.stringify([c.source, d.source, d.test("x"), c.test("x")]), "[\"y\",\"x\",true,false]");
});

testCase(6, function () {
checkEval("aXbX".replace(/X/g, () => "aXa".replace(/X/g, "-")), "aa-aba-a");
});

testCase(7, function () {
function mk() { return /(\d+)-(\d+)/g } var s = "1-2 33-44"; checkEval(s.replace(mk(), (m, x, y) => s.replace(mk(), "$2") + y), "2 442 2 4444");
});

;__ce.end(undefined);
