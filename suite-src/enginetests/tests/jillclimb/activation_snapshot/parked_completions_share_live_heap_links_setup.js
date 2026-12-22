/*---
description: jillclimb activation_snapshot::parked_completions_share_live_heap_links_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class Counter {
  #n = 0;
  mark(digit) {
    this.#n = this.#n * 10 + digit;
    return this.#n;
  }
}
const Create = new Proxy(Counter.bind(null), {});
const cell = new Counter(), alias = cell;
const values = new Map([[cell, cell], ["other", cell]]).values();
const digit = /[24]/g;
let count = 0;
function* read(x) {
  try {
    yield x;
    return null;
  } finally {
    if (yield values.next().value) count = x.mark(+digit.exec("42")[0]);
  }
}
const a = read(alias), b = read(cell);
checkEval(a.next().value === cell && b.next().value === cell
  && a.return(cell).value === alias && b.throw(alias).value === cell
  && count === 0, "true");


;__ce.end(undefined);
