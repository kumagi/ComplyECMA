/*---
description: go-quickjs TestDeleteOptionalChain
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {b: 1}; checkEval([delete o?.b, "b" in o].join(), "true,false");
});

testCase(1, function () {
var o = {b: {c: 1}}; checkEval([delete o?.b.c, "c" in o.b].join(), "true,false");
});

testCase(2, function () {
var o = {b: {c: 1}}; checkEval([delete o.b?.["c"], "c" in o.b].join(), "true,false");
});

testCase(3, function () {
var n = null; checkEval([delete n?.b, delete n?.b.c, delete n?.[f()]].join(), "true,true,true");
});

testCase(4, function () {
var o = Object.freeze({b: 1}); checkEval([delete o?.b, "b" in o].join(), "false,true");
});

testCase(5, function () {
checkEval((0, eval)("\"use strict\"; var o = Object.freeze({b: 1}); try { delete o?.b; \"none\" } catch (e) { e.name }"), "TypeError");
});

testCase(6, function () {
checkEval((0, eval)("var o = {}; try { delete o?.b.c; \"none\" } catch (e) { e.name }"), "TypeError");
});

testCase(7, function () {
var o = {m() { return {x: 1} }}; checkEval(delete o?.m().x, "true");
});

;__ce.end(undefined);
