/*---
description: jillclimb reflect_builtin::proxy::key_list_effects_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let s = Symbol(), t = { a: 1 };
t[s] = 2;
Reflect.preventExtensions(t);
let keys = Reflect.ownKeys(new Proxy(t, {
  ownKeys() {
    return [s, "a"];
  },
}));
checkEval(keys.length === 2 && keys[0] === s && keys[1] === "a", "true");


;__ce.end(undefined);
