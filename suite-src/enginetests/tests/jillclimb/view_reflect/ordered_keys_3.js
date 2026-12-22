/*---
description: jillclimb view_reflect::ordered_keys_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(4, { maxByteLength: 4 }), a = new Int16Array(b, 0, 2);
b.resize(2);
var x = Reflect.ownKeys(a);
b.resize(4);
var y = Reflect.ownKeys(a);
checkEval(x.length === 0 && y.length === 2 && y[1] === "1", "true");


;__ce.end(undefined);
