/*---
description: jillclimb string_builtin::public::raw_wrapper_and_mutable_literals
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var seen, checks = 0;
Object.defineProperty(Number.prototype, "length", {
  get: function() {
    "use strict";
    if (typeof this === "object") checks++;
    seen = this;
    this[1] = "before";
    return 2;
  },
});
Object.defineProperty(Number.prototype, "0", {
  get: function() {
    if (this === seen) checks++;
    return "l";
  },
});
var sub = {
  toString: function() {
    seen[1] = "after";
    return "!";
  },
};
var spare = {
  toString: function() {
    throw 1;
  },
};
var result = String.raw({ raw: 12 }, sub, spare);
checkEval(checks === 2 && result === "l!after", "true");


;__ce.end(undefined);
