/*---
description: jillclimb date_builtin::embedding::inherited_options
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var saved;
Object.defineProperty(Number.prototype, "localeMatcher", {
  get: function() {
    saved = this;
    this.hourCycle = "h23";
    return undefined;
  },
});
Object.defineProperty(Number.prototype, "timeZone", {
  get: function() {
    if (saved !== this) throw 1;
    return "+0530";
  },
});
var text = new Date(0).toLocaleTimeString("en", 42);
checkEval(saved.valueOf() === 42 && text === "05:30:00", "true");


;__ce.end(undefined);
