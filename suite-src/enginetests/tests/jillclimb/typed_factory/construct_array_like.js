/*---
description: jillclimb typed_factory::construct_array_like
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "",
  src = {
    get length() {
      log += "l";
      return {
        valueOf() {
          log += "v";
          return 3;
        },
      };
    },
    get 0() {
      log += "a";
      return {
        valueOf() {
          src[1] = 7;
          return 1;
        },
      };
    },
  };
let a = new Float32Array(src);
checkEval(log === "lva" && a[0] === 1 && a[1] === 7 && Number.isNaN(a[2]), "true");


;__ce.end(undefined);
