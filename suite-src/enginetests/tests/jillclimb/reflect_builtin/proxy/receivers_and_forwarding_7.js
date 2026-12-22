/*---
description: jillclimb reflect_builtin::proxy::receivers_and_forwarding_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let t = {}, p = new Proxy(t, {});
checkEval(Reflect.setPrototypeOf(p, null) && Reflect.getPrototypeOf(t) === null
  && Reflect.isExtensible(p) && Reflect.preventExtensions(p)
  && !Reflect.isExtensible(t), "true");


;__ce.end(undefined);
