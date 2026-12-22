/*---
description: jillclimb collator_builtin::embedding::options_receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let saved;
Object.defineProperty(Number.prototype, "usage", {
  get() {
    saved = this;
    return "sort";
  },
});
Object.defineProperty(Number.prototype, "numeric", {
  get() {
    return this === saved;
  },
});
function Custom() {}
Custom.prototype = Object.create(Intl.Collator.prototype);
const c = Reflect.construct(Intl.Collator, ["en", 5], Custom);
checkEval(Object.getPrototypeOf(c) === Custom.prototype
  && c.resolvedOptions().numeric && c.compare("9", "10") < 0, "true");


;__ce.end(undefined);
