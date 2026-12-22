/*---
description: jillclimb view_reflect::intercepted_receiver_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t = new Uint8Array(1),
  v = {
    valueOf() {
      throw 7;
    },
  };
var r = Proxy.revocable({}, {});
r.revoke();
checkEval(Reflect.set(t, "-0", v, r.proxy) && Reflect.set(t, 1, v, r.proxy)
  && (function() {
    try {
      Reflect.set(t, 0, v, r.proxy);
      return false;
    } catch (e) {
      return e instanceof TypeError;
    }
  })(), "true");


;__ce.end(undefined);
