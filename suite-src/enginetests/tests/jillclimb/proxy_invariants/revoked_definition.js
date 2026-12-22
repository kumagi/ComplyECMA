/*---
description: jillclimb proxy_invariants::revoked_definition
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function probe(define, key) {
  const { proxy, revoke } = Proxy.revocable({}, {});
  let reads = 0;
  try {
    define(proxy, key, {
      get value() {
        ++reads;
        revoke();
      },
    });
  } catch (e) {
    if (reads !== 1 || !(e instanceof TypeError)) throw e;
    return Object.getOwnPropertyDescriptor(e, "message");
  }
  throw 1;
}
function consistent(define, key) {
  const before = probe(define, key);
  const after = probe(define, String(key));
  return before !== undefined && after !== undefined
    && before.value === after.value;
}
const direct = consistent(Object.defineProperty, 8123796);
const reflected = consistent(Reflect.defineProperty, 8123797);
checkEval(direct && reflected, "true");


;__ce.end(undefined);
