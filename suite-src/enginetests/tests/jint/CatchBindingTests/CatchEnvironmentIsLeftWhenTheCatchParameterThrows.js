/*---
description: jint CatchBindingTests::CatchEnvironmentIsLeftWhenTheCatchParameterThrows
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

var x = 'outer';
let seen;
try {
  try { throw { get y() { throw 'boom'; } }; }
  catch ({ x = 'inner', y }) { }
  finally { seen = typeof x === 'string' ? x : 'tdz'; }
} catch (e) { }
checkEval(seen, "outer");

;__ce.end(undefined);
