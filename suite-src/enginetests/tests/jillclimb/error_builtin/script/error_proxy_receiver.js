/*---
description: jillclimb error_builtin::script::error_proxy_receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "", caught;
const reason = {};
const pair = Proxy.revocable(new Error(), {
  get(target, key, receiver) {
    if (receiver !== pair.proxy) throw 1;
    if (key === "name") {
      log += "n";
      return {
        toString() {
          log += "t";
          return "unchecked";
        },
      };
    }
    if (key === "message") {
      log += "m";
      throw reason;
    }
    throw 2;
  },
});
const brand = Error.isError(pair.proxy);
try {
  Error.prototype.toString.call(pair.proxy);
} catch (e) {
  caught = e;
}
pair.revoke();
checkEval(!brand && !Error.isError(pair.proxy) && caught === reason && log === "ntm", "true");


;__ce.end(undefined);
