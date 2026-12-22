/*---
description: jillclimb guest_realm::embedding::lower_limit_during_handler_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const source = Promise.resolve(), token = {}, product = {};
let calls = 0, delivered = 0, entered = false, handlerError;
function child() {
  entered = true;
}
function handler() {
  ++calls;
  stopCalls();
  try {
    child();
  } catch (e) {
    handlerError = e;
  }
  if (reject) throw token;
  return token;
}
function observe(promise) {
  promise.then(v => {
    if (!reject && v === token) ++delivered;
  }, e => {
    if (reject && e === token) ++delivered;
  });
}
checkEval(true, "true");


;__ce.end(undefined);
