/*---
description: jillclimb iterator_wrap::intercepted_failures
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
const reason = {},
  i = new Proxy(
    {},
    {
      get(t, k) {
        if (k === "next") return () => ({ value: 1 });
        if (k === "return") n++;
        throw 8;
      },
    },
  );
try {
  Iterator.prototype.some.call(i, () => {
    throw reason;
  });
} catch (e) {
  if (e === reason) n++;
}
const p = Proxy.revocable({}, {});
p.revoke();
try {
  Iterator.prototype.every.call(p.proxy, () => true);
} catch (e) {
  if (e instanceof TypeError) n++;
}
checkEval(n === 3, "true");


;__ce.end(undefined);
