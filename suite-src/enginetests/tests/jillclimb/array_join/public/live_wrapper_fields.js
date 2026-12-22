/*---
description: jillclimb array_join::public::live_wrapper_fields
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let box, seen = "";
Boolean.prototype.length = 4;
Object.defineProperty(Boolean.prototype, "0", {
  get() {
    "use strict";
    box = this;
    this[1] = undefined;
    this[3] = "z";
    return "x";
  },
});
const text = Array.prototype.join.call(true, "/");
const first = box;
Array.prototype.forEach.call(true, function(v, i, receiver) {
  if (receiver !== box || box === first) throw 1;
  if (i === 1 && v !== undefined) throw 2;
  seen += i;
});
checkEval(text === "x///z" && seen === "013" && Object.hasOwn(first, "1")
, "true");


;__ce.end(undefined);
