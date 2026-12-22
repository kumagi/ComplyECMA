/*---
description: jillclimb reflect_builtin::proxy::symbol_key_mismatches
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const secret = Symbol("hidden detail");
function rejects(target, keys) {
  const p = new Proxy(target, {
    ownKeys() {
      return keys;
    },
  });
  try {
    Reflect.ownKeys(p);
    return false;
  } catch (e) {
    return e instanceof TypeError && !e.message.includes("hidden detail");
  }
}
const fixed = Object.defineProperty({}, secret, { value: 1 });
const closed = Object.preventExtensions({ [secret]: 1 });
checkEval(rejects(fixed, []) && rejects(closed, [])
  && rejects(Object.preventExtensions({}), [secret]), "true");


;__ce.end(undefined);
