/*---
description: jillclimb promise_builtin::guest::custom_promise_constructor
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let seen = 0;
function yes(n) {
  seen = seen * 10 + n;
  return false;
}
function no(n) {
  seen = seen * 10 - n;
  return false;
}
function C(executor) {
  if (new.target !== C || executor.length !== 2 || executor.name !== "")
    throw 1;
  executor();
  executor(yes, no);
  this.value = seen;
}
C.resolve = Promise.resolve;
C.reject = Promise.reject;
C.withResolvers = Promise.withResolvers;
const a = C.resolve(4);
const b = C.reject(1);
const d = C.withResolvers();
checkEval(a.value === 0 && b.value === 4 && d.promise.value === 39
  && d.resolve === yes && d.reject === no, "true");


;__ce.end(undefined);
