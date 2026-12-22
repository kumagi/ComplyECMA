/*---
description: jillclimb array_builtin::public::reuse_last_index
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = [], last = 4294967294, max = 4294967295;
a[max] = 7;
a[last] = 8;
a.length = 0;
const shrunk = a.length === 0 && !(last in a) && a[max] === 7;
Object.defineProperty(a, last, { value: 9 });
const blocked = !Reflect.defineProperty(a, "length", {
  value: 0,
  writable: false,
});
checkEval(shrunk && blocked && a.length === max && a[last] === 9
  && !Object.getOwnPropertyDescriptor(a, "length").writable
  && Reflect.set(a, max, 10) && a[max] === 10, "true");


;__ce.end(undefined);
