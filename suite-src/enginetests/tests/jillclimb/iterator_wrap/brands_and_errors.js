/*---
description: jillclimb iterator_wrap::brands_and_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const i = { next: {} }, w = Iterator.from(i), plain = Object.create(w);
const absent = Iterator.from({});
const err = {};
let count = 0;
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
try {
  w.next();
} catch (e) {
  if (e instanceof TypeError) count++;
}
try {
  absent.next();
} catch (e) {
  if (e instanceof TypeError) count++;
}
try {
  Iterator.from({ [Symbol.iterator]: 1 });
} catch (e) {
  if (e instanceof TypeError) count++;
}
try {
  Iterator.from({
    [Symbol.iterator]() {
      return 0;
    },
  });
} catch (e) {
  if (e instanceof TypeError) count++;
}
try {
  Iterator.from({
    get next() {
      throw err;
    },
  });
} catch (e) {
  if (e === err) count++;
}
i.return = 0;
try {
  w.return();
} catch (e) {
  if (e instanceof TypeError) count++;
}
checkEval(count === 8, "true");


;__ce.end(undefined);
