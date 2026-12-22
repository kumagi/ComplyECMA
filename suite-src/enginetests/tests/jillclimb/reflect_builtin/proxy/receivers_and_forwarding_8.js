/*---
description: jillclimb reflect_builtin::proxy::receivers_and_forwarding_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let t = { x: 1 },
  p = new Proxy(t, {}),
  get = Reflect.get,
  del = Reflect.deleteProperty;
Reflect.get = () => 0;
Reflect.deleteProperty = () => false;
checkEval(get(p, "x") === 1 && del(p, "x") && !Reflect.has(p, "x"), "true");


;__ce.end(undefined);
