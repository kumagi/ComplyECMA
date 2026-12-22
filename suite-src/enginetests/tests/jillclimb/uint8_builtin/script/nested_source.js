/*---
description: jillclimb uint8_builtin::script::nested_source
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var backing = new ArrayBuffer(3, { maxByteLength: 4 });
var all = new Uint8Array(backing);
var input = "AQID";
var p = new Uint8Array(backing, 1).setFromBase64(input, {
  get alphabet() {
    input = "////";
    all.setFromHex(Uint8Array.fromBase64(input).toHex());
    backing.resize(4);
    return "base64";
  },
});
checkEval(p.read === 4 && p.written === 3 && all.toHex() === "ff010203", "true");


;__ce.end(undefined);
