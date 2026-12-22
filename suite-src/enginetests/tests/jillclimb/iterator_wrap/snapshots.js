/*---
description: jillclimb iterator_wrap::snapshots
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function make() {
  let n = 0;
  return {
    next() {
      return { value: ++n, done: false };
    },
  };
}
const i = make(), w = Iterator.from(i), alias = w;
const broken = { next: {} }, blocked = Iterator.from(broken);
broken.next = i.next.bind(i);
i.next = 0;
checkEval(w.next().value, "1");


;__ce.end(undefined);
