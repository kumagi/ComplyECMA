/*---
description: jillclimb enumerate::embedding::shadowed_keys_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let seen = "", p = new Proxy({ x: 1, y: 2 }, {}), t = Object.create(p);
Object.defineProperties(t, {
  x: { value: 5 },
  first: { enumerable: true, value: 0 },
});
for (let key in t) seen += key + " ";
checkEval(seen === "first y ", "true");


;__ce.end(undefined);
