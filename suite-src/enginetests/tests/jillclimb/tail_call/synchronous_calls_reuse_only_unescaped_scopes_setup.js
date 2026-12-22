/*---
description: jillclimb tail_call::synchronous_calls_reuse_only_unescaped_scopes_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function add(a, b) {
  const r = a + b;
  return r;
}
function invoke(n) {
  if (n) {
    let x = add(n, 1);
    return x + n;
  }
}
function capture(a) {
  return () => ++a;
}
function mapped(a) {
  return arguments;
}
const f = capture(11), args = mapped(7);
checkEval(invoke(6), "13");


;__ce.end(undefined);
