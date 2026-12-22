/*---
description: jillclimb object_builtin::embedding::intercepted_stack_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0,
  count = 0,
  t = {},
  p = new Proxy(t, {
    defineProperty(obj, k, d) {
      count++;
      return Reflect.defineProperty(obj, k, d);
    },
  });
let attrs = {
  get key() {
    n++;
    if (n < 64) Object.defineProperties(n % 2 ? t : p, attrs);
    return { value: 1 };
  },
};
checkEval(Object.defineProperties(p, attrs) === p && t.key === 1 && n === 64
  && count === 32, "true");


;__ce.end(undefined);
