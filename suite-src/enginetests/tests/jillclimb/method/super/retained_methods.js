/*---
description: jillclimb method::super::retained_methods
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let base = { x: 3 };
let home = {
  __proto__: base,
  f() {
    return () => super.x + this.y;
  },
};
let receiver = { y: 4, f: home.f };
let next = receiver.f();
delete home.f;
checkEval(next(), "7");


;__ce.end(undefined);
