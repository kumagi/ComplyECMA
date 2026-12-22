/*---
description: jillclimb array_iterator::public::elements_advance_before_access
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let first = true, mark = {}, caught = false, nested;
let size = {
  valueOf: function() {
    if (first) {
      first = false;
      throw mark;
    }
    return 3;
  },
};
let source = { length: size, 1: 7, 2: 9 };
Object.defineProperty(source, "0", {
  get: function() {
    nested = it.next().value;
    throw this;
  },
});
let it = Array.prototype.entries.call(source);
try {
  it.next();
} catch (e) {
  caught = e === mark;
}
let second = false;
try {
  it.next();
} catch (e) {
  second = e === source;
}
let final = it.next().value;
checkEval(caught && second && nested[0] === 1 && nested[1] === 7
  && final[0] === 2 && final[1] === 9 && it.next().done, "true");


;__ce.end(undefined);
