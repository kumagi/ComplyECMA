/*---
description: jillclimb reflect_builtin::proxy::observed_primitive_names_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let t = {}, a = new Proxy(t, {});
checkEval(Reflect.defineProperty(a, 893456, { value: 1, configurable: true })
  && Reflect.has(a, 893456) && Reflect.deleteProperty(a, 893456)
  && !Reflect.has(t, 893456), "true");


;__ce.end(undefined);
