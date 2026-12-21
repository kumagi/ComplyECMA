/*---
description: lumen tests::proxy_keys
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var p=new Proxy({a:1,b:2},{}); Object.keys(p).join(',')
;
var p=new Proxy({},{ownKeys(){return ['x','y']},getOwnPropertyDescriptor(t,k){return {value:1,enumerable:true,configurable:true}}}); checkEval(Object.keys(p).join(','), "x,y");
var p=new Proxy({},{ownKeys(){return ['x','y']},getOwnPropertyDescriptor(t,k){return {value:1,enumerable:k==='x',configurable:true}}}); checkEval(Object.keys(p).join(','), "x");

;__ce.end(undefined);
