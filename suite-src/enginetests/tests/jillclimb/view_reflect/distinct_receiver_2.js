/*---
description: jillclimb view_reflect::distinct_receiver_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1), b = [];
a[0] = 5;
checkEval(Reflect.get(a, 0, undefined) === 5 && !Reflect.set(a, 0, 9, undefined)
  && Reflect.set(a, 0, 9, b) && b.length === 1 && b[0] === 9 && a[0] === 5, "true");


;__ce.end(undefined);
