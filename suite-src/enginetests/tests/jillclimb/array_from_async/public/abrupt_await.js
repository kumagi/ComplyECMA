/*---
description: jillclimb array_from_async::public::abrupt_await
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ok = false, token = {}, closed = false, p = Promise.resolve({});
Object.defineProperty(p, "constructor", {
  get() {
    throw token;
  },
});
var s = {
  next() {
    return p;
  },
  return() {
    closed = true;
  },
};
s[Symbol.asyncIterator] = function() {
  return this;
};
var result = Array.fromAsync(s);
result.then(null, e => {
  ok = e === token && !closed;
});
checkEval(result instanceof Promise && !ok, "true");


;__ce.end(undefined);
