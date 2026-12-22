/*---
description: jillclimb json_builtin::embedding::revive_typed_elements
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = new Uint8Array(2);
const alias = new Uint8Array(a.buffer);
a[0] = 10;
a[1] = 11;
let count = 0;
const obj = JSON.parse("{\"a\":0,\"b\":[10,11]}", function(k, v, c) {
  if (k === "a") this.b = a;
  if (this === a) {
    if (c.source !== undefined) throw 1;
    if (k === "0") return undefined;
    return {
      valueOf() {
        count++;
        return 259;
      },
    };
  }
  return v;
});
checkEval(obj.b === a && alias[0] === 10 && alias[1] === 3 && count === 1, "true");


;__ce.end(undefined);
