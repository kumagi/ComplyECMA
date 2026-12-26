/*---
description: njs unit::Functions_8
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = async function () {}; checkEval(a.name, "a");
});

testCase(1, function () {
let a = () => {}; checkEval(a.name, "a");
});

testCase(2, function () {
let a = async () => {}; checkEval(a.name, "a");
});

testCase(3, function () {
checkEval(Function().name, "anonymous");
});

testCase(4, function () {
var o = {f: function (){}, g: () => {}, h: async function(){}};checkEval([o.f.name, o.g.name, o.h.name], "f,g,h");
});

testCase(5, function () {
checkEval(({t(){}}).t.name, "t");
});

;__ce.end(undefined);
