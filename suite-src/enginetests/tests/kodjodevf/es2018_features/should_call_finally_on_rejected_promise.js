/*---
description: js_interpreter es2018_features::should_call_finally_on_rejected_promise
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
          let finallyCalled = false;
          const p = Promise.reject(new Error('test'));
          p.finally(() => { finallyCalled = true; });
          // Catch error separately to avoid 'catch' keyword parsing issue
          p.then(null, () => {});
;
checkAsync(function () {
return finallyCalled;
}, "true");

;__ce.end(undefined, $DONE);
