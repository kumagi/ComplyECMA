/*---
description: lumen tests::proxy_set_invariant
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
var t={};Object.defineProperty(t,'x',{value:1,writable:false,configurable:false});var p=new Proxy(t,{set(){return true}});p.x=2
});
});

testCase(1, function () {
var t={x:1};var p=new Proxy(t,{set(o,k,v){o[k]=v;return true}});p.x=5; checkEval(t.x, "5");
});

;__ce.end(undefined);
