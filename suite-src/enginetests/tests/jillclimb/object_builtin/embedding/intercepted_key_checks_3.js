/*---
description: jillclimb object_builtin::embedding::intercepted_key_checks_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let t = {},
  count = 0,
  k = Symbol(),
  trap = {
    ownKeys() {
      return [k, k];
    },
  };
let p = new Proxy(t, trap);
try {
  Object.keys(p);
} catch (e) {
  if (e instanceof TypeError) count++;
}
Object.defineProperty(t, "hidden", { value: 7 });
trap.ownKeys = function() {
  return [];
};
try {
  Object.getOwnPropertySymbols(p);
} catch (e) {
  if (e instanceof TypeError) count++;
}
trap.ownKeys = function() {
  return ["hidden", "extra"];
};
Object.preventExtensions(t);
try {
  Object.values(p);
} catch (e) {
  if (e instanceof TypeError) count++;
}
checkEval(count === 3, "true");


;__ce.end(undefined);
