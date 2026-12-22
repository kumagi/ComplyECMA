/*---
description: jillclimb method::script::computed_names
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let k = Symbol("f");
let o = {
  [k](n) {
    return this === o && n === 3;
  },
};
class C {
  static [k]() {
    return this === C;
  }
}
checkEval(o[k].name === "[f]" && o[k](3) && C[k].name === "[f]"
  && C[k]() && C[Symbol("f")] === undefined, "true");


;__ce.end(undefined);
