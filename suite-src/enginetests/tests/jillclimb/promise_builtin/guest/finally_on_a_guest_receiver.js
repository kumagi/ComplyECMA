/*---
description: jillclimb promise_builtin::guest::finally_on_a_guest_receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const obj = {};
obj.cleanup = Promise.prototype.finally;
const item = {};
obj.then = function(f, r) {
  return this === obj && f === item && r === item;
};
const plain = obj.cleanup(item);
const done = Promise.resolve(0);
Promise.resolve = null;
done.then = function(thunk, missing) {
  if (thunk.name !== "" || thunk.length !== 0 || missing !== undefined) throw 1;
  try {
    thunk(7);
  } catch (e) {
    return e === item;
  }
  return false;
};
obj.then = function(f, r) {
  if (this !== obj || f === r || f.length !== 1 || r.name !== "") throw 2;
  return r(item);
};
const ok = obj.cleanup(function(...args) {
  if (args.length !== 0) throw 3;
  return done;
});
checkEval(plain && ok, "true");


;__ce.end(undefined);
