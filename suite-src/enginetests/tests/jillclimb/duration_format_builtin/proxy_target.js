/*---
description: jillclimb duration_format_builtin::proxy_target
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
function Other() {}
const proto = {};
const target = new Proxy(Other, {
  get(t, k) {
    log += k;
    return proto;
  },
});
const locales = {
  get length() {
    log += "L";
    return 0;
  },
};
const f = Reflect.construct(Intl.DurationFormat, [locales], target);
checkEval(log === "prototypeL" && Object.getPrototypeOf(f) === proto
  && Intl.DurationFormat.prototype.format.call(f, "PT1S") === "1 sec", "true");


;__ce.end(undefined);
