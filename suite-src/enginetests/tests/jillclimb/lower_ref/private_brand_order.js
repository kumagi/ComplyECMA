/*---
description: jillclimb lower_ref::private_brand_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function make() {
  return class {
    #x = 0;
    test(o) {
      if (#x in o || !(#x in this)) return 0;
      let n = 0;
      try {
        o.#x = ++n;
      } catch (e) {
        if (e.name === "TypeError") n += 2;
      }
      try {
        o.#x += ++n;
      } catch (e) {
        if (e.name === "TypeError") n += 4;
      }
      return n;
    }
  };
}
let A = make(), B = make();
checkEval(new A().test(new B()), "7");


;__ce.end(undefined);
