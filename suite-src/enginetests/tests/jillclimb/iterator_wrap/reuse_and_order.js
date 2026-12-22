/*---
description: jillclimb iterator_wrap::reuse_and_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = 0;
const i = {
  get next() {
    if (this === i) log = log * 10 + 3;
    Object.setPrototypeOf(i, Iterator.prototype);
    return 7;
  },
};
const source = {
  get [Symbol.iterator]() {
    if (this === source) log = 1;
    return function() {
      if (this === source && arguments.length === 0) log = log * 10 + 2;
      return i;
    };
  },
};
Object.defineProperty(Iterator, Symbol.hasInstance, {
  value: () => {
    throw 8;
  },
});
const x = Iterator.from(source);
const arr = [].values();
checkEval(x === i && log === 123 && Iterator.from(arr) === arr, "true");


;__ce.end(undefined);
