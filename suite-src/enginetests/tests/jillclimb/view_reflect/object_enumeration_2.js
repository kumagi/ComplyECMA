/*---
description: jillclimb view_reflect::object_enumeration_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(2);
var k = Symbol();
Object.defineProperty(a, "hidden", { value: "value" });
a[k] = 8;
var s = Object.getOwnPropertySymbols(a), names = Object.getOwnPropertyNames(a);
checkEval(names.length === 3 && names[2] === "hidden" && s.length === 1 && s[0] === k, "true");


;__ce.end(undefined);
