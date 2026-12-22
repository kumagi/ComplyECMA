/*---
description: jillclimb heap::restore::store_before
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let calls = "";
class Store {
  #n = 0;
  get #slot() {
    calls += "g";
    return this.#n;
  }
  set #slot(n) {
    calls += "s";
    this.#n = n;
  }
  get value() {
    return this.#slot;
  }
  set value(n) {
    this.#slot = n;
  }
}
const store = new Store();
const iter = [3, 7].values();
const alias = iter;
checkEval(store.value = iter.next().value, "3");


;__ce.end(undefined);
