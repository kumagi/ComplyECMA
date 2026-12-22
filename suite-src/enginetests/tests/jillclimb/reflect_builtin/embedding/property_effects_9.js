/*---
description: jillclimb reflect_builtin::embedding::property_effects_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let text = new String("a"), trace = "";
function remove(s) {
  "use strict";
  return delete s[0n];
}
try {
  remove("a");
} catch (e) {
  if (e instanceof TypeError) trace += "d";
}
for (const op of [Reflect.deleteProperty, Reflect.getOwnPropertyDescriptor]) {
  const p = Proxy.revocable(text, {});
  const key = {
    [Symbol.toPrimitive](hint) {
      if (hint !== "string") throw 1;
      trace += "k";
      p.revoke();
      return 892774;
    },
  };
  try {
    op(p.proxy, key);
  } catch (e) {
    if (e instanceof TypeError) trace += "r";
  }
}
checkEval(trace === "dkrkr" && !Reflect.deleteProperty(text, 0n)
  && Reflect.getOwnPropertyDescriptor(text, 0n).value === "a"
  && delete ("a")[9007199254740993n], "true");


;__ce.end(undefined);
