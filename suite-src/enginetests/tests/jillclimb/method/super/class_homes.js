/*---
description: jillclimb method::super::class_homes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class C {
  x = super.v;
  constructor() {
    this.y = super.v + 1;
  }
  f() {
    return super.v + this.y;
  }
  static f() {
    return super.v;
  }
}
Object.setPrototypeOf(C.prototype, { v: 3 });
Object.setPrototypeOf(C, { v: 9 });
let c = new C();
checkEval(c.x === 3 && c.f() === 7 && C.f() === 9, "true");


;__ce.end(undefined);
