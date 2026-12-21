/*---
description: lumen tests::object_rest_destructuring_assignment
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var s=Symbol('x');var o={2:'b',a:1};o[s]=9;var r;({...r}=o);Object.keys(r).join(',')+'|'+(r[s]===9)
;
var r;({...r}='hi');checkEval(r[0]+r[1], "hi");
var host={};var v={x:1,y:2};({...host.rest}=v);checkEval(host.rest.x+','+host.rest.y, "1,2");
});

testCase(1, function () {
checkThrows("SyntaxError", "var a,b;({...a,b}={})");
});

;__ce.end(undefined);
