/*---
description: lumen tests::proxy_for_in_and_has_own
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o={a:1,b:2}; var p=new Proxy(new Proxy(o,{}),{}); var out=[]; for(var k in p)out.push(k); out.sort().join(',')
;
var o={a:1}; var p=new Proxy(o,{}); checkEval(Object.prototype.hasOwnProperty.call(p,'a'), "true");
var o={a:1}; var p=new Proxy(o,{}); checkEval(p.propertyIsEnumerable('a'), "true");
var o={a:1}; var p=new Proxy(o,{}); checkEval(Object.getOwnPropertyDescriptor(p,'a').enumerable, "true");

;__ce.end(undefined);
