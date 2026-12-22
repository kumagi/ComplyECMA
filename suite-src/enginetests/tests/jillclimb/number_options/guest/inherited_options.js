/*---
description: jillclimb number_options::guest::inherited_options
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var saved;
Object.defineProperty(Number.prototype, "localeMatcher", {
  get: function() {
    saved = this;
    this.style = "percent";
    return "best fit";
  },
});
Object.defineProperty(Number.prototype, "signDisplay", {
  get: function() {
    if (this !== saved) throw 1;
    return "always";
  },
});
var fmt = Intl.NumberFormat("en", 42);
checkEval(saved.valueOf() === 42 && fmt.format(0.5) === "+50%", "true");


;__ce.end(undefined);
