/*---
description: lumen tests::symbol_proto_to_primitive_and_tag
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object(Symbol.toPrimitive)[Symbol.toPrimitive]() === Symbol.toPrimitive
;
checkEval(Symbol.prototype[Symbol.toStringTag], "Symbol");
Object.prototype.toString.call(Object(Symbol()))
;
var d=Object.getOwnPropertyDescriptor(Symbol.prototype, Symbol.toPrimitive); checkEval([d.writable,d.enumerable,d.configurable].join(','), "false,false,true");

;__ce.end(undefined);
