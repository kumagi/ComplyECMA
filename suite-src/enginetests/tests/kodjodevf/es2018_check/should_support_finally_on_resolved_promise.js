/*---
description: js_interpreter es2018_check::should_support_finally_on_resolved_promise
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
          let finallyCalled = false;
          let promiseValue = null;
          Promise.resolve(42)
            .finally(() => { finallyCalled = true; })
            .then(value => { promiseValue = value; });
;
checkAsync(function () {
return finallyCalled;
}, "true");

;__ce.end(undefined, $DONE);
