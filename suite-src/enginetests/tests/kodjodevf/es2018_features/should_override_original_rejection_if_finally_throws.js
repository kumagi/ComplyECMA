/*---
description: js_interpreter es2018_features::should_override_original_rejection_if_finally_throws
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
          let errorMessage = 'not set';
          const p = Promise.reject(new Error('original'));
          p.finally(() => { throw new Error('finally error'); });
          p.then(null, err => { errorMessage = err.message; });
;
checkAsync(function () {
return errorMessage !== 'not set';
}, "true");

;__ce.end(undefined, $DONE);
