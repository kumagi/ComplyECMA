/*---
description: lumen tests::compound_assignment_resolves_reference_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var x=0;var scope={get x(){delete this.x;return 2}};with(scope){x^=3}scope.x
;
var n=0;var o={v:5};function base(){n++;return o}base()[('v')]+=1;checkEval(n+'', "1");
var hit=false;var k={toString(){hit=true;return 'x'}};var b=null;try{b[k]^=1}catch(e){}checkEval(String(hit), "false");
});

testCase(1, function () {
checkThrows("ReferenceError", function () {
'use strict';Object.defineProperty(globalThis,'gx',{configurable:true,get(){delete globalThis.gx;return 2}});gx^=3
});
});

;__ce.end(undefined);
