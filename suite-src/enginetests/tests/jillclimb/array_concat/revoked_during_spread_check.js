/*---
description: jillclimb array_concat::revoked_during_spread_check
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function probe(flag) {
  let reads = 0;
  const r = Proxy.revocable([], {
    get(t, k) {
      if (k !== Symbol.isConcatSpreadable) throw 1;
      ++reads;
      r.revoke();
      return flag;
    },
  });
  try {
    const a = [].concat(r.proxy);
    return flag === false && reads === 1 && a.length === 1 && a[0] === r.proxy;
  } catch (e) {
    return flag !== false && reads === 1 && e instanceof TypeError;
  }
}
checkEval(probe(false) && probe(undefined) && probe(true), "true");


;__ce.end(undefined);
