/*---
description: jillclimb data_builtin::intercepted_prototype_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(1), log = "";
var r = Proxy.revocable(DataView.bind(null), {
  get: function() {
    r.revoke();
    return null;
  },
});
try {
  Reflect.construct(DataView, [b], r.proxy);
} catch (e) {
  if (e instanceof TypeError) log += "r";
}
var h = Proxy.revocable(DataView.bind(null), {
  get: function() {
    h.revoke();
    return DataView.prototype;
  },
});
checkEval(log === "r" && Reflect.construct(DataView, [b], h.proxy).buffer === b, "true");


;__ce.end(undefined);
