/*---
description: jillclimb lower_ref::private_target_capture
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class C {
  #x = 2;
  static run() {
    let a = new C(), old = a, b = new C();
    a.#x += (a = b, b.#x += 5);
    let n = old.#x * 10 + b.#x;
    a = old;
    ({ x: a.#x = 4 } = {
      get x() {
        a = b;
      },
    });
    return n * 100 + old.#x * 10 + b.#x;
  }
}
checkEval(C.run(), "9747");


;__ce.end(undefined);
