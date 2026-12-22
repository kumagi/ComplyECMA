/*---
description: jillclimb typed_slice::original_end_after_start
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array([1, 2, 3, 4]), log = "";
function select(method) {
  var end = {
    valueOf() {
      log += "e";
      return this.index;
    },
  };
  var args = [{
    valueOf() {
      log += "s";
      args[1] = {
        valueOf() {
          throw 1;
        },
      };
      end.index = 3;
      return 1;
    },
  }, end];
  return Reflect.apply(a[method], a, args).join();
}
checkEval(select("slice") === "2,3" && select("subarray") === "2,3" && log === "sese", "true");


;__ce.end(undefined);
