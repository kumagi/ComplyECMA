/*---
description: jillclimb argument_evaluation::argument_order::spread_reads_method_once
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let reads = 0;
const sequence = {
  get [Symbol.iterator]() {
    ++reads;
    return function*() {
      yield 7;
    };
  },
};
function first(x) {
  return x;
}
checkEval(first(...sequence) === 7 && reads === 1, "true");


;__ce.end(undefined);
