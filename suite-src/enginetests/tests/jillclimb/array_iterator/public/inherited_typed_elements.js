/*---
description: jillclimb array_iterator::public::inherited_typed_elements
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t = new Uint8Array(1);
var src = { length: 2 };
Object.setPrototypeOf(src, t);
var it = Array.prototype.values.call(src);
t[0] = 42;
var a = it.next(), b = it.next();
checkEval(!a.done && a.value === 42 && !b.done && b.value === undefined && it.next().done, "true");


;__ce.end(undefined);
