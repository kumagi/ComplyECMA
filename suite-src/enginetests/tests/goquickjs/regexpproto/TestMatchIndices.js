/*---
description: go-quickjs TestMatchIndices
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify(/a(b)/d.exec("xab").indices), "[[1,3],[2,3]]");
});

testCase(1, function () {
checkEval(String(/a(b)/.exec("xab").indices), "undefined");
});

testCase(2, function () {
checkEval(JSON.stringify(/(a)(b)?/d.exec("a").indices), "[[0,1],[0,1],null]");
});

testCase(3, function () {
checkEval(JSON.stringify(/(a)()/d.exec("a").indices), "[[0,1],[0,1],[1,1]]");
});

testCase(4, function () {
checkEval(JSON.stringify(/(?<n>b)/d.exec("ab").indices.groups), "{\"n\":[1,2]}");
});

testCase(5, function () {
checkEval(String(/(?<n>b)/d.exec("ab").indices.groups.n), "1,2");
});

testCase(6, function () {
checkEval(String(/(b)/d.exec("ab").indices.groups), "undefined");
});

testCase(7, function () {
checkEval(String("bab".match(/(a)/du).indices), "1,2,1,2");
});

testCase(8, function () {
var d = Object.getOwnPropertyDescriptor(/a/d.exec("a"), "indices");
		  checkEval([d.writable, d.enumerable, d.configurable].join(","), "true,true,true");
});

testCase(9, function () {
checkEval(String(/a/d.flags) + "," + /a/d.hasIndices + "," + /a/.hasIndices, "d,true,false");
});

testCase(10, function () {
var [all, g] = /a(b)/d.exec("ab").indices; checkEval(all.join("-") + "|" + g.join("-"), "0-2|1-2");
});

;__ce.end(undefined);
