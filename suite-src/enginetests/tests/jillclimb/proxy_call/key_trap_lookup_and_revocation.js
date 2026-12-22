/*---
description: jillclimb proxy_call::key_trap_lookup_and_revocation
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let calls = 0;
const p = Proxy.revocable(
  { x: 1 },
  {
    get ownKeys() {
      if (++calls === 1) return 42;
      if (calls === 2) return () => null;
      p.revoke();
      return null;
    },
  },
);
function rejected() {
  try {
    Reflect.ownKeys(p.proxy);
    return false;
  } catch (e) {
    return e instanceof TypeError;
  }
}
if (!rejected() || !rejected()) throw 1;
const keys = Reflect.ownKeys(p.proxy);
checkEval(rejected() && calls === 3 && keys.length === 1 && keys[0] === "x", "true");


;__ce.end(undefined);
