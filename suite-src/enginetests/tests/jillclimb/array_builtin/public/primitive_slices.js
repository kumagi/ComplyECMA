/*---
description: jillclimb array_builtin::public::primitive_slices
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const slice = Array.prototype.slice;
Object.defineProperty(String.prototype, "constructor", {
  get() {
    throw 1;
  },
});
const pair = slice.call("a\u{10001}b", 1, -1);
const empty = slice.call(7);
checkEval(Array.isArray(pair) && pair.length === 2
  && pair[0] === "\ud800" && pair[1] === "\udc01"
  && Array.isArray(empty) && empty.length === 0 && empty !== slice.call(7), "true");


;__ce.end(undefined);
