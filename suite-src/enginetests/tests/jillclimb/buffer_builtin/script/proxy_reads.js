/*---
description: jillclimb buffer_builtin::script::proxy_reads
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = "",
  opt = new Proxy(
    {},
    {
      get: function(o, k, r) {
        if (k === "maxByteLength" && r === opt) log += "o";
        return 3;
      },
    },
  );
var target = new Proxy(ArrayBuffer.bind(null), {
  get: function(o, k, r) {
    if (k === "prototype" && r === target) log += "p";
    return ArrayBuffer.prototype;
  },
});
var b = Reflect.construct(ArrayBuffer, [2, opt], target);
var c = new Proxy(
  {},
  {
    get: function(o, k, r) {
      if (k === Symbol.species && r === c) log += "s";
      throw 8;
    },
  },
);
b.constructor = c;
try {
  b.slice();
} catch (e) {
  if (e === 8) log += "x";
}
checkEval(log === "opsx" && b.resizable, "true");


;__ce.end(undefined);
