/*---
description: js_interpreter es2018_features::should_call_finally_on_resolved_promise
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
          let finallyCalled = false;
          Promise.resolve(42)
            .finally(() => { finallyCalled = true; });
;
checkAsync(function () {
return finallyCalled;
}, "true");

;__ce.end(undefined, $DONE);
