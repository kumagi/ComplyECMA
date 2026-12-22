/*---
description: jillclimb disposable_builtin::script::suppressed
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const s = new DisposableStack(), x = {}, saved = SuppressedError;
let trace = 0, error;
s.defer(function() {
  trace = trace * 10 + 1;
  throw x;
});
s.defer(function() {
  trace = trace * 10 + 2;
  throw 2;
});
s.defer(function() {
  trace = trace * 10 + 3;
  throw undefined;
});
SuppressedError = null;
try {
  s.dispose();
} catch (e) {
  error = e;
}
s[Symbol.dispose]();
checkEval(trace === 321 && s.disposed && error instanceof saved && error.error === x
  && error.suppressed instanceof saved && error.suppressed.error === 2
  && error.suppressed.suppressed === undefined, "true");


;__ce.end(undefined);
