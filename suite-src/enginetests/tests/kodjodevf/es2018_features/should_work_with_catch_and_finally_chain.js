/*---
description: js_interpreter es2018_features::should_work_with_catch_and_finally_chain
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
          let result;
          const p = Promise.reject(new Error('test'));
          p.then(null, err => 'caught')
            .finally(() => {})
            .then(x => { result = x; });
;
checkAsync(function () {
return result;
}, "caught");

;__ce.end(undefined, $DONE);
