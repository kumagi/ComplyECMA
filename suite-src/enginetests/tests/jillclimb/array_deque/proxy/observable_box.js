/*---
description: jillclimb array_deque::proxy::observable_box
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let box, val, bad = false;
Object.defineProperty(String.prototype, "3", {
  set(v) {
    box = this;
    val = v;
  },
});
try {
  Array.prototype.push.call("ab", 4, 5);
} catch (e) {
  bad = e instanceof TypeError;
}
checkEval(bad && val === 5 && box[2] === 4 && box.valueOf() === "ab" && box.length === 2, "true");


;__ce.end(undefined);
