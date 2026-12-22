/*---
description: jillclimb compatibility::corpus::private_counter
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Both private accessor functions persist alongside the implicit BigInt zero.
class Counter {
  #count = 0n;
  get #value() { return this.#count; }
  set #value(n) { this.#count = n; }
  get current() { return this.#value; }
  next() { return ++this.#value; }
}
const counter = new Counter();
checkEval(counter.current === 0n, "true");


;__ce.end(undefined);
