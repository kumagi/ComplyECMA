/*---
description: jillclimb vm_generator::generator_prototype
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var obj = {
    *f() {
      yield this;
    },
  },
  f = obj.f;
var g = obj.f(), before = f.prototype;
f.prototype = { custom: 123 };
var h = obj.f();
f.prototype = null;
var k = obj.f();
checkEval(g.next().value === obj && h.custom === 123 && h.next === undefined
  && g.next.call(h).value === obj && k.next().value === obj
  && before.next === k.next, "true");


;__ce.end(undefined);
