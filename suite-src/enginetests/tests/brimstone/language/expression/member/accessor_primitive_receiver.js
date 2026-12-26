/*---
description: brimstone language/expression/member/accessor_primitive_receiver.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

var seen;

Object.defineProperty(Number.prototype, "method", {
  get: function () { "use strict"; return typeof this; },
  set: function (value) { "use strict"; seen = typeof this; },
  configurable: true,
});

var key = "method";

// GetNamedProperty
assert.sameValue((1).method, "number");

// GetProperty
assert.sameValue((1)[key], "number");

// SetNamedProperty
seen = undefined;
(1).method = 1;
assert.sameValue(seen, "number");

// SetProperty
seen = undefined;
(1)[key] = 1;
assert.sameValue(seen, "number");
