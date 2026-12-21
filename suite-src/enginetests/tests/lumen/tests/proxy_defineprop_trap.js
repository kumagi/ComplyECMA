/*---
description: lumen tests::proxy_defineprop_trap
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log=''; var p=new Proxy({},{defineProperty(t,k,d){log+=k+':'+d.value;return true}}); Object.defineProperty(p,'x',{value:7}); log
;
var p=new Proxy({},{defineProperty(){return true}}); checkEval(Reflect.defineProperty(p,'x',{value:1}), "true");
var p=new Proxy({},{defineProperty(){return false}}); checkEval(Reflect.defineProperty(p,'x',{value:1}), "false");
var t={}; var p=new Proxy(t,{}); Object.defineProperty(p,'a',{value:5,configurable:true}); checkEval(t.a, "5");
});

testCase(1, function () {
checkThrows("TypeError", function () {
var p=new Proxy({},{defineProperty(){return false}}); Object.defineProperty(p,'x',{value:1})
});
});

;__ce.end(undefined);
