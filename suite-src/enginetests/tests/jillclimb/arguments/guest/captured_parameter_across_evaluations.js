/*---
description: jillclimb arguments::guest::captured_parameter_across_evaluations
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var args;
function make(x) {
  args = arguments;
  return () => x;
}
var get = make(1);
checkEval(args.callee === make, "true");


;__ce.end(undefined);
