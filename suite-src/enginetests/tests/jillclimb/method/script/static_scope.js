/*---
description: jillclimb method::script::static_scope
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class C {
  static f = () => this === C && new.target === undefined;
  static anonymous = class {};
  static {
    var block = 3;
    this.get = () => block;
  }
  static {
    var block = 7;
    this.next = () => block;
  }
}
let Original = C;
C = null;
checkEval(Original.f() && Original.f.name === "f"
  && Original.anonymous.name === "anonymous"
  && Original.get() === 3 && Original.next() === 7
  && typeof block === "undefined", "true");


;__ce.end(undefined);
