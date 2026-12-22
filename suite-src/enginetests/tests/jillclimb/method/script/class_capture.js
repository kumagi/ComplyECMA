/*---
description: jillclimb method::script::class_capture
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class Counter {
  constructor(n) {
    this.n = n;
  }
  step(d) {
    this.n += d;
    return Counter;
  }
  static of(n) {
    return new Counter(n);
  }
}
let C = Counter;
Counter = null;
let x = C.of(7);
checkEval(x.step(4) === C && x.n === 11 && x.constructor === C, "true");


;__ce.end(undefined);
