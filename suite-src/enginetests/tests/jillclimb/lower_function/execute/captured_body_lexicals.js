/*---
description: jillclimb lower_function::execute::captured_body_lexicals
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x = 3) {
  var x;
  function g() {
    return y;
  }
  let y = x;
  try {
    let y = 99;
    throw 4;
  } catch (e) {
    return g() + y + e;
  }
}
checkEval(f(), "10");


;__ce.end(undefined);
