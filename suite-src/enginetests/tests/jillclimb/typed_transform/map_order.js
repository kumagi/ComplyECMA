/*---
description: jillclimb typed_transform::map_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array([1, 2, 3]), trace = "", owner = {}, receiver = {};
Object.defineProperty(a, "constructor", {
  get: function() {
    trace += "C";
    return owner;
  },
});
owner[Symbol.species] = function(n) {
  trace += n;
  a[0] = 10;
  return a;
};
var b = a.map(function(x, i, arg) {
  if (arg !== a || this !== receiver || arguments.length !== 3) throw 9;
  trace += "M" + i;
  if (i && a[i - 1] !== i + 10) throw 8;
  return {
    valueOf() {
      trace += "V" + i;
      a[i + 1] = x + 1;
      return x + 1;
    },
  };
}, receiver);
checkEval(b === a && b[2] === 13 && trace === "C3M0V0M1V1M2V2", "true");


;__ce.end(undefined);
