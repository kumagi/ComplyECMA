/*---
description: jillclimb uint8_builtin::script::nested_options
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function nested(n) {
  if (n === 0) return "base64";
  var a = Uint8Array.fromBase64("AA==", {
    get alphabet() {
      return nested(n - 1);
    },
  });
  return a.at(0) === 0 ? "base64" : "invalid";
}
checkEval(nested(32) === "base64", "true");


;__ce.end(undefined);
