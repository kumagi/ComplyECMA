/*---
description: lumen tests::object_literal_proto_setter
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o={__proto__:Array.prototype};Object.getPrototypeOf(o)===Array.prototype
;
var o={__proto__:null};checkEval(Object.getPrototypeOf(o), "null");
var o={__proto__:5};checkEval([o.hasOwnProperty('__proto__'),Object.getPrototypeOf(o)===Object.prototype].join(','), "false,true");
var o={'__proto__':Array.prototype};checkEval(Object.getPrototypeOf(o)===Array.prototype, "true");
var o={['__proto__']:5};checkEval(o.__proto__, "5");
var x;({__proto__:x}={['__proto__']:7});checkEval(String(x), "7");

;__ce.end(undefined);
