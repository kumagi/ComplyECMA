/*---
description: jillclimb iterator_builtin::close_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const p = Iterator.prototype;
let reads = 0, closes = 0, original = {}, closeError = {}, valid = 0;
const i = {
  get next() {
    reads++;
    return function() {
      return { value: 1 };
    };
  },
  get return() {
    closes++;
    throw closeError;
  },
};
for (const k of ["some", "every", "find", "reduce", "forEach"]) {
  try {
    p[k].call(i, 1);
  } catch (e) {
    if (e instanceof TypeError) valid++;
  }
}
if (closes !== 5 || reads !== 0) throw 2;
try {
  p.some.call(i, () => true);
} catch (e) {
  if (e === closeError) valid++;
}
try {
  p.find.call(i, () => {
    throw original;
  });
} catch (e) {
  if (e === original) valid++;
}
const bad = {
  next() {
    throw original;
  },
  get return() {
    throw closeError;
  },
};
try {
  p.every.call(bad, () => false);
} catch (e) {
  if (e === original) valid++;
}
checkEval(valid === 8 && reads === 2 && closes === 7, "true");


;__ce.end(undefined);
