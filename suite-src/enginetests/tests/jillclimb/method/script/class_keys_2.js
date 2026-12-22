/*---
description: jillclimb method::script::class_keys_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let blocked = false;
try {
  (class {
    static ["prototype"]() {}
  });
} catch (e) {
  blocked = e.name === "TypeError";
}
checkEval(blocked, "true");


;__ce.end(undefined);
