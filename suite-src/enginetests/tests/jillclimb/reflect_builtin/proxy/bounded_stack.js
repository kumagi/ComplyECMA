/*---
description: jillclimb reflect_builtin::proxy::bounded_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = { x: 1 }, i = 0, answer;
while (i < 256) {
  obj = new Proxy(obj, {});
  i++;
}
try {
  answer = Reflect.get(obj, "x");
} catch (e) {
  answer = 2;
}
checkEval(answer, "1");


;__ce.end(undefined);
