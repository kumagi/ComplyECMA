/*---
description: jillclimb builtin_work::collect_iterator
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const alias = {};
let count = 0;
const iterator = {
  get [Symbol.iterator]() {
    throw 1;
  },
  get next() {
    if (++count > 1) throw 2;
    let index = 0;
    return function() {
      if (this !== iterator || arguments.length) throw 3;
      if (index === 96)
        return {
          done: true,
          get value() {
            throw 4;
          },
        };
      return { value: index++ % 2 ? alias : [index].values().toArray()[0] };
    };
  },
  get return() {
    throw 5;
  },
};
const a = Iterator.prototype.toArray.call(iterator, 7);
checkEval(Array.isArray(a) && a.length === 96 && a[94] === 95
  && a[1] === alias && a[95] === alias && count === 1, "true");


;__ce.end(undefined);
