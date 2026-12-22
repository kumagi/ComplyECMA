/*---
description: jillclimb object_builtin::embedding::intercepted_integrity_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "",
  p = new Proxy(
    {},
    {
      preventExtensions() {
        log += "P";
        return false;
      },
      ownKeys() {
        throw 1;
      },
    },
  );
try {
  Object.seal(p);
} catch (e) {
  if (e instanceof TypeError) log += "T";
}
checkEval(log === "PT" && Object.isExtensible(p), "true");


;__ce.end(undefined);
