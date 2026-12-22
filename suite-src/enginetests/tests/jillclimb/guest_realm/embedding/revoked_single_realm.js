/*---
description: jillclimb guest_realm::embedding::revoked_single_realm
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let pair = Proxy.revocable(() => 1, {});
let rejected = false;
Promise.resolve(1).then(pair.proxy).catch(error =>
  rejected = error instanceof TypeError
);
pair.revoke();
checkEval(!rejected, "true");


;__ce.end(undefined);
