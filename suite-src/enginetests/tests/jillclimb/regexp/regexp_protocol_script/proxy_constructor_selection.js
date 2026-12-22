/*---
description: jillclimb regexp::regexp_protocol_script::proxy_constructor_selection
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const rx = /a/;
let log = "";
const candidate = Proxy.revocable(function() {}, {
  construct() {
    log += "M";
    return {
      exec() {
        return null;
      },
    };
  },
});
rx.constructor = { [Symbol.species]: candidate.proxy };
Object.defineProperty(rx, "flags", {
  get() {
    log += "F";
    return "";
  },
});
const all = RegExp.prototype[Symbol.matchAll];
const ended = all.call(rx, "a").next().done;
candidate.revoke();
let first = false, second = false;
try {
  all.call(rx, "a");
} catch (e) {
  first = e instanceof TypeError;
}
rx.constructor[Symbol.species] = new Proxy(() => {}, {});
try {
  all.call(rx, "a");
} catch (e) {
  second = e instanceof TypeError;
}
checkEval(ended && first && second && log === "FMF", "true");


;__ce.end(undefined);
