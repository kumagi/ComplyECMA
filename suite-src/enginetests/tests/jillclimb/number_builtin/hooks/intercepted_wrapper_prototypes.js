/*---
description: jillclimb number_builtin::hooks::intercepted_wrapper_prototypes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Reflect.get = null;
function check(C, useObject) {
  let trace = "", value, error;
  let proto = {};
  let input = {
    valueOf() {
      trace += "n";
      return 9007199254740993n;
    },
  };
  let ctor = Proxy.revocable(function() {}, {
    get(t, k, r) {
      if (k !== "prototype" || r !== ctor.proxy) throw "wrong lookup";
      trace += "p";
      ctor.revoke();
      return useObject ? proto : null;
    },
  });
  try {
    value = Reflect.construct(C, [input], ctor.proxy);
  } catch (e) {
    error = e;
  }
  if (trace !== (C === Number ? "np" : "p")) return false;
  if (!useObject) return error instanceof TypeError;
  return Object.getPrototypeOf(value) === proto
    && C.prototype.valueOf.call(value)
      === (C === Number ? 9007199254740992 : true);
}
checkEval(check(Number, true) && check(Number, false)
  && check(Boolean, true) && check(Boolean, false), "true");


;__ce.end(undefined);
