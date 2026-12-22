/*---
description: jillclimb view_reflect::numeric_spelling_boundaries
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1);
checkEval(Reflect.defineProperty(a, 9007199254740993n, { value: 7 })
  && !Reflect.defineProperty(a, 9007199254740992n, { value: 7 })
  && Reflect.get(a, "9007199254740993") === 7
  && !Reflect.has(a, 9007199254740992n), "true");


;__ce.end(undefined);
