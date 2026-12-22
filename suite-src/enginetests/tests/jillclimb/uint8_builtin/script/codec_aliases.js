/*---
description: jillclimb uint8_builtin::script::codec_aliases
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var decode = Uint8Array.fromHex, a = decode("ff0000ff");
var b = a.subarray(1, 3);
var p = b.setFromBase64(" -_8= ", { alphabet: "base64url" });
checkEval(p.read === 6 && p.written === 2 && a.toHex() === "fffbffff"
  && b.toBase64({ omitPadding: true }) === "+/8", "true");


;__ce.end(undefined);
