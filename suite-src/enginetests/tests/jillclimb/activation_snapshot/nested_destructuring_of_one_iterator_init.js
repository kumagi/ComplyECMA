/*---
description: jillclimb activation_snapshot::nested_destructuring_of_one_iterator_init
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "", count = 0, fail = false, dest = {}, caught;
let it = {
  [Symbol.iterator]() {
    return this;
  },
  get next() {
    let id = ++count;
    log += id;
    return function() {
      if (id === 1) return { value: this };
      log += "n";
      return {
        get value() {
          if (fail) throw "read";
          return 7;
        },
      };
    };
  },
};
function* assign() {
  [[dest[yield 2]]] = it;
}
let g = assign();
checkEval(g.next().value === 2 && log === "12", "true");


;__ce.end(undefined);
