/*---
description: jillclimb typed_mutation::set_proxy_source
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = new Uint8Array(2), log = "";
let source = new Proxy(new Uint8Array(0), {
  get(target, key, receiver) {
    if (receiver !== source) throw 17;
    log += key;
    if (key === "length") return 2;
    return a[0] + 1;
  },
  has() {
    throw 18;
  },
});
a.set(source);
checkEval(log === "length01" && a[0] === 1 && a[1] === 2, "true");


;__ce.end(undefined);
