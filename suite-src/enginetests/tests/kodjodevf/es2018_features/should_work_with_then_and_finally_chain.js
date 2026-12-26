/*---
description: js_interpreter es2018_features::should_work_with_then_and_finally_chain
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
          let result;
          Promise.resolve(10)
            .then(x => x * 2)
            .finally(() => {})
            .then(x => { result = x; });
;
checkAsync(function () {
return result;
}, "20");

;__ce.end(undefined, $DONE);
