/*---
description: jillclimb reflect_builtin::proxy::inherited_write_outcomes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let o = Object.create(new Uint8Array(1)), p = new Proxy(o, {});
let value = {
  valueOf() {
    throw 1;
  },
};
checkEval(Reflect.set(p, 1, value, o) && !Object.hasOwn(o, 1)
  && Reflect.set(p, 0, value, o) && o[0] === value, "true");


;__ce.end(undefined);
