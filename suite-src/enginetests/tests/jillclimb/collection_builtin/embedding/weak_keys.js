/*---
description: jillclimb collection_builtin::embedding::weak_keys
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let m = new WeakMap();
let s = new WeakSet();
let k = Symbol("a");
let o = {};
let threw = false;
m.set(k, o);
s.add(o);
try {
  s.add(Symbol.for("b"));
} catch (e) {
  threw = true;
}
checkEval(threw && s.has(m.get(k)), "true");


;__ce.end(undefined);
