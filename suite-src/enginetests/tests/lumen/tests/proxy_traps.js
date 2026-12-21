/*---
description: lumen tests::proxy_traps
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log=''; var p=new Proxy({},{getPrototypeOf(t){log+='gp';return Array.prototype}}); Object.getPrototypeOf(p)===Array.prototype && log==='gp'
;
var p=new Proxy({},{ownKeys(){return ['a','b']}}); checkEval(Object.getOwnPropertyNames(p).join(','), "a,b");
var p=new Proxy({},{ownKeys(){return ['a','b']}}); checkEval(Reflect.ownKeys(p).join(','), "a,b");
var p=new Proxy({},{getPrototypeOf(){return null}}); checkEval(Object.getPrototypeOf(p), "null");
var p=new Proxy({a:1,b:2},{}); checkEval(Object.getOwnPropertyNames(p).join(','), "a,b");
var p=new Proxy([1,2],{}); checkEval(Object.getPrototypeOf(p)===Array.prototype, "true");
checkEval(Object.getPrototypeOf('x')===String.prototype, "true");

;__ce.end(undefined);
