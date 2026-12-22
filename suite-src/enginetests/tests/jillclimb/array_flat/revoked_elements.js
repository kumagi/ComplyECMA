/*---
description: jillclimb array_flat::revoked_elements
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const p = Proxy.revocable([], {});
p.revoke();
const a = [p.proxy];
let failures = 0;
try {
  a.flat();
} catch (e) {
  if (e instanceof TypeError) failures++;
}
try {
  a.flatMap(x => x);
} catch (e) {
  if (e instanceof TypeError) failures++;
}
checkEval(failures === 2 && a.flat(0)[0] === p.proxy
  && [a].flat()[0] === p.proxy && a.flatMap(x => [x])[0] === p.proxy, "true");


;__ce.end(undefined);
