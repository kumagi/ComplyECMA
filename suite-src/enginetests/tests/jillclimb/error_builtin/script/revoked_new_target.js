/*---
description: jillclimb error_builtin::script::revoked_new_target
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let calls = 0;
const prototype = {};
const message = {
  toString() {
    ++calls;
    return "ready";
  },
};
function make(proto) {
  const pair = Proxy.revocable(function() {}, {
    get(target, name) {
      if (name !== "prototype") throw 1;
      pair.revoke();
      return proto;
    },
  });
  return Reflect.construct(TypeError, [message], pair.proxy);
}
const e = make(prototype);
let invalid = false;
try {
  make(null);
} catch (err) {
  invalid = err instanceof TypeError;
}
checkEval(invalid && calls === 1 && Object.getPrototypeOf(e) === prototype
  && e.message === "ready", "true");


;__ce.end(undefined);
