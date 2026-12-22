/*---
description: jillclimb iterator_lazy::states
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let h, count = 0;
const i = {
  get return() {
    if (h.next().done && h.return().done) count++;
    throw 7;
  },
};
h = Iterator.prototype.take.call(i, 1);
try {
  h.return();
} catch (e) {
  if (e === 7) count++;
}
function probe() {
  try {
    h.next();
  } catch (e) {
    if (e instanceof TypeError) count++;
  }
  try {
    h.return();
  } catch (e) {
    if (e instanceof TypeError) count++;
  }
  return {};
}
const j = {
  next() {
    return { value: 1 };
  },
  return: probe,
};
h = Iterator.prototype.map.call(j, probe);
const plain = Object.create(h);
try {
  plain.next();
} catch (e) {
  if (e instanceof TypeError) count++;
}
try {
  plain.return();
} catch (e) {
  if (e instanceof TypeError) count++;
}
checkEval(!h.next().done && h.return(9).value === undefined && h.next().done
  && count === 8, "true");


;__ce.end(undefined);
