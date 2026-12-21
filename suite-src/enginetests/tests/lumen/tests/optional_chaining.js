/*---
description: lumen tests::optional_chaining
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var f=null; f?.()
;
var a=null; a?.b.c.d
;
var a={b:null}; a?.b?.c
;
var a={b:{c:5}}; checkEval(a?.b?.c, "5");
var a=null; a?.b['x'].y
;
var o={m(){return 7}}; checkEval(o?.m(), "7");
var o=null; o?.m()
;
var o={a:{b(){return 3}}}; checkEval(o?.a.b(), "3");
var o={f:null}; o.f?.()
;
var x={y:{z:1}}; checkEval((x?.y).z, "1");
var a={b:1}; checkEval(a?.b, "1");
});

testCase(1, function () {
checkThrows("TypeError", function () {
var a=null; (a?.b).c
});
});

;__ce.end(undefined);
