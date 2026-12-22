/*---
description: jillclimb array_sort::public::nested_indexed_reads
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function visit(n) {
  const data = [-1, 0];
  const p = new Proxy(data, {
    get(t, k) {
      if (k === "1" && n > 0) return 1 + visit(n - 1);
      return t[k];
    },
  });
  const method = n % 2 === 0 ? Array.prototype.sort : Array.prototype.toSorted;
  const result = method.call(p, (a, b) => b - a);
  return result === p ? data[0] : result[0];
}
checkEval(visit(40) === 40, "true");


;__ce.end(undefined);
