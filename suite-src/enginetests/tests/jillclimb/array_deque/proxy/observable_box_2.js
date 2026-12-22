/*---
description: jillclimb array_deque::proxy::observable_box_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let box, val, bad = false;
Object.defineProperty(String.prototype, "2", {
  set(v) {
    box = this;
    val = v;
  },
});
try {
  Array.prototype.unshift.call("ab", 4, 5);
} catch (e) {
  bad = e instanceof TypeError;
}
checkEval(bad && val === "a" && box[3] === "b" && box[0] === "a" && box.length === 2, "true");


;__ce.end(undefined);
