/*---
description: jillclimb reflect_builtin::proxy::descriptor_observation_order_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let t = {}, d = Object.create(null), p = new Proxy(t, {});
d.value = 3;
Object.prototype.get = 1;
checkEval(Reflect.defineProperty(p, "x", d) && t.x === 3, "true");


;__ce.end(undefined);
