/*---
description: jillclimb iterator_joint::concat_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
for (
  const bad of [0, "abc", null, {}, { next() {} }, { [Symbol.iterator]: 1 }]
) {
  try {
    Iterator.concat([], bad);
  } catch (e) {
    if (e instanceof TypeError) n++;
  }
}
const h = Iterator.concat({
  [Symbol.iterator]() {
    return 1;
  },
});
try {
  h.next();
} catch (e) {
  if (e instanceof TypeError) n++;
}
// A missing next is observable only when the opened iterator is stepped.
const missing = Iterator.concat({
  [Symbol.iterator]() {
    return {};
  },
});
try {
  missing.next();
} catch (e) {
  if (e instanceof TypeError) n++;
}
checkEval(n === 8 && missing.next().done && h.next().done && Iterator.concat().next().done
  && Iterator.concat({
    [Symbol.iterator]() {
      throw 1;
    },
  }).return().done, "true");


;__ce.end(undefined);
