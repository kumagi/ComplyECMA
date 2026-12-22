/*---
description: jillclimb lower_class::yield_in_field_key
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* make() {
  return class {
    [yield 3] = 5;
  };
}
var g = make(), key = g.next(), finish = g.next("x");
checkEval(key.value === 3 && !key.done && finish.done && new finish.value().x === 5, "true");


;__ce.end(undefined);
