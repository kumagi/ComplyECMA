/*---
description: jillclimb vm_generator::delegated_pattern_cleanup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var n = 0;
function* a() {
  try {
    yield undefined;
  } finally {
    n = n * 10 + 1;
  }
}
function* b() {
  try {
    yield a();
  } finally {
    n = n * 10 + 2;
  }
}
function* inner() {
  yield 4;
}
function* f() {
  try {
    let [[x = yield* inner()]] = b();
  } finally {
    n = n * 10 + 3;
  }
}
var g = f(), a1 = g.next(), a2 = g.return(20);
checkEval(a1.value === 4 && a2.value === 20 && a2.done && n === 123, "true");


;__ce.end(undefined);
