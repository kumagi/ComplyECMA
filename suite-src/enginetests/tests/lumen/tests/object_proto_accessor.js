/*---
description: lumen tests::object_proto_accessor
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var p={x:1}; var o={}; o.__proto__=p; o.x
;
var p={}; var o=Object.create(p); checkEval(o.__proto__===p, "true");
checkEval(({}).__proto__===Object.prototype, "true");
var d=Object.getOwnPropertyDescriptor(Object.prototype,'__proto__'); typeof d.get+','+typeof d.set+','+d.configurable
;
var o={}; o.__proto__=5; checkEval(Object.getPrototypeOf(o)===Object.prototype, "true");

;__ce.end(undefined);
