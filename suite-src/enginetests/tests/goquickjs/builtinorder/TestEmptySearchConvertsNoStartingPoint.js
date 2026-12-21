/*---
description: go-quickjs TestEmptySearchConvertsNoStartingPoint
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = 0; var from = {valueOf: function () { n++; return 0 }}; checkEval([].includes(1, from) + "," + n, "false,0");
});

testCase(1, function () {
var n = 0; var from = {valueOf: function () { n++; return 0 }}; checkEval([].indexOf(1, from) + "," + n, "-1,0");
});

testCase(2, function () {
var n = 0; var from = {valueOf: function () { n++; return 0 }}; checkEval(Array.prototype.includes.call({length: 0}, 1, from) + "," + n, "false,0");
});

testCase(3, function () {
var n = 0; var from = {valueOf: function () { n++; return 0 }}; checkEval(Array.prototype.indexOf.call({length: 0}, 1, from) + "," + n, "-1,0");
});

testCase(4, function () {
var n = 0; var from = {valueOf: function () { n++; return 0 }}; checkEval([1].includes(1, from) + "," + n, "true,1");
});

testCase(5, function () {
var n = 0; var from = {valueOf: function () { n++; return 0 }}; checkEval([1].indexOf(1, from) + "," + n, "0,1");
});

;__ce.end(undefined);
