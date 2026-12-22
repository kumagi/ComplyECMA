/*---
description: jillclimb iterator_lazy::flattening
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "", n = 0;
const a = {
  next() {
    return { value: n++ };
  },
  get return() {
    log += "A";
    throw 8;
  },
};
const b = {
  next() {
    return { value: 7 };
  },
  get return() {
    log += "B";
    throw 6;
  },
};
const h = Iterator.prototype.flatMap.call(
  a,
  (v, i) => v === 0 ? [] : i === 1 ? b : null,
);
if (h.next().value !== 7) throw 3;
let first;
try {
  h.return();
} catch (e) {
  first = e;
}
checkEval(first === 6 && log === "BA" && n === 2 && h.next().done && h.return().done, "true");


;__ce.end(undefined);
