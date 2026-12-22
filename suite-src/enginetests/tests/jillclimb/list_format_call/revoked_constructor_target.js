/*---
description: jillclimb list_format_call::revoked_constructor_target
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
const custom = {};
const tag = {
  toString() {
    log += "t";
    return "en";
  },
};
const live = Proxy.revocable(function() {}, {
  get(base, key, receiver) {
    if (key !== "prototype" || receiver !== live.proxy) throw 1;
    log += "p";
    live.revoke();
    return custom;
  },
});
const C = Intl.ListFormat;
const list = Reflect.construct(C, [[tag]], live.proxy);
const inner = Proxy.revocable(function() {}, {});
const bound = inner.proxy.bind(null).bind(null);
Object.defineProperty(bound, "prototype", {
  get() {
    log += "b";
    inner.revoke();
    return null;
  },
});
try {
  Reflect.construct(C, [[tag]], bound);
} catch (e) {
  if (e instanceof TypeError) log += "e";
}
checkEval(log === "ptbe" && Object.getPrototypeOf(list) === custom
  && C.prototype.format.call(list, ["a", "b"]) === "a and b", "true");


;__ce.end(undefined);
