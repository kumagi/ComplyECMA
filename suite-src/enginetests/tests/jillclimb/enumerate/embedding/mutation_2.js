/*---
description: jillclimb enumerate::embedding::mutation_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let t = Object.create(null), seen = "";
t.own = 0;
let p = new Proxy({ added: 1 }, {});
for (let key in t) {
  seen += key + " ";
  if (key === "own") Object.setPrototypeOf(t, p);
}
checkEval(seen === "own added ", "true");


;__ce.end(undefined);
