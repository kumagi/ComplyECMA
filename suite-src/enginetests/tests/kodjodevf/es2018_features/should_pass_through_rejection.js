/*---
description: js_interpreter es2018_features::should_pass_through_rejection
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
          let errorMessage;
          const p = Promise.reject(new Error('original'));
          p.finally(() => { return 99; });
          p.then(null, err => { errorMessage = err.message; });
;
checkAsync(function () {
return errorMessage;
}, "original");

;__ce.end(undefined, $DONE);
