/*---
description: jillclimb aggregate_builtin::early_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const marker = {};
const list = {};
list[Symbol.iterator] = function() {
  throw 3;
};
const options = Object.create({
  get cause() {
    throw marker;
  },
});
let count = 0;
try {
  AggregateError(list, Symbol.iterator, options);
} catch (e) {
  if (e instanceof TypeError) count += 1;
}
try {
  AggregateError(list, 0, options);
} catch (e) {
  if (e === marker) count += 1;
}
try {
  AggregateError(null);
} catch (e) {
  if (e instanceof TypeError) count += 1;
}
const e = new AggregateError([], undefined, { cause: undefined });
checkEval(count === 3 && Object.hasOwn(e, "cause") && !Object.hasOwn(e, "message"), "true");


;__ce.end(undefined);
