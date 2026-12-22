/*---
description: jillclimb disposable_builtin::script::nested_cleanup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const root = new DisposableStack();
let top = root, n = 0;
for (let i = 0; i < 160; ++i) top = top.use(new DisposableStack());
top.defer(function() {
  n++;
});
try {
  root.dispose();
} catch (e) {
  n = -1;
}
checkEval(n, "1");


;__ce.end(undefined);
