/*---
description: jillclimb forward::dense::fixed_indices
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = [10, 11, 12, 13];
Object.defineProperty(a, "1", { configurable: false });
const symbol = Symbol();
a[symbol] = 1;
a["-0"] = 2;
a["01"] = 3;
a["4294967295"] = 4;
const shrunk = Reflect.defineProperty(a, "length", {
  value: 0,
  writable: false,
});
const grew = Reflect.set(a, "2", 15);
function inspect(x, y) {
  return x === 10 && y === 11;
}
checkEval(!shrunk && !grew && a.length === 2 && inspect.apply(null, a)
  && a[2] === undefined && a[3] === undefined
  && a[symbol] === 1 && a["-0"] === 2 && a["01"] === 3
  && a["4294967295"] === 4, "true");


;__ce.end(undefined);
