/*---
description: jillclimb activation_snapshot::resolved_symbol_key_survives_restore_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = Symbol("x"), b = Symbol("x"), next = a, log = "";
let key = {
  [Symbol.toPrimitive](hint) {
    log += hint;
    return next;
  },
};
class Pair {
  [a] = 2;
  [b] = 3;
}
let target = new Pair();
let p = new Proxy(target, {
  get(t, k) {
    log += k === a ? "g" : "?";
    return t[k];
  },
  set(t, k, v) {
    log += k === a ? "s" : "?";
    t[k] = v;
    return true;
  },
  ownKeys() {
    return [b, a];
  },
});
function* edit() {
  return p[key] += yield 1;
}
let it = edit();
checkEval(it.next().value === 1 && log === "stringg", "true");


;__ce.end(undefined);
