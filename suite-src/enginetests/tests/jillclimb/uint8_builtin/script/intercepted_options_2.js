/*---
description: jillclimb uint8_builtin::script::intercepted_options_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = "",
  a = Uint8Array.fromHex("ff"),
  p = new Proxy(
    {},
    {
      get: function(t, k, r) {
        if (r !== p) throw 1;
        log += k;
        if (k === "alphabet") return "base64url";
        return true;
      },
    },
  );
checkEval(a.toBase64(p) === "_w" && log === "alphabetomitPadding" && a.toHex(p) === "ff"
  && log === "alphabetomitPadding", "true");


;__ce.end(undefined);
