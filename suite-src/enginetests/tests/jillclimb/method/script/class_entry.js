/*---
description: jillclimb method::script::class_entry
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let C = class Inner {
  f() {
    return Inner;
  }
};
let x = new C();
let n = 0;
try {
  C();
} catch (e) {
  if (e.name === "TypeError") n++;
}
try {
  new x.f();
} catch (e) {
  if (e.name === "TypeError") n++;
}
checkEval(n === 2 && x.f() === C && C.name === "Inner", "true");


;__ce.end(undefined);
