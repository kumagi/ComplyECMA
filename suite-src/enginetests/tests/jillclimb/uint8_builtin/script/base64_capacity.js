/*---
description: jillclimb uint8_builtin::script::base64_capacity
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(3), b = new Uint8Array(1);
var p = a.setFromBase64("AQID?"), q = a.setFromBase64("AQID ");
var r = b.setFromBase64("AQI?");
checkEval(p.read === 4 && p.written === 3 && q.read === 4 && q.written === 3
  && r.read === 0 && r.written === 0 && a.toHex() === "010203" && b[0] === 0, "true");


;__ce.end(undefined);
