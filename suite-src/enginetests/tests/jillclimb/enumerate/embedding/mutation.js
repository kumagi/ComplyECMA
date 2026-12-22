/*---
description: jillclimb enumerate::embedding::mutation
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let t = { first: 1, second: 2 }, p = new Proxy(t, {}), seen = "";
for (let key in p) {
  seen += key + " ";
  if (key === "first") {
    delete t.second;
    t.third = 3;
  }
}
checkEval(seen === "first ", "true");


;__ce.end(undefined);
