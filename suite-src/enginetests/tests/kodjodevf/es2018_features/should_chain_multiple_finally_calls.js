/*---
description: js_interpreter es2018_features::should_chain_multiple_finally_calls
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
          let count = 0;
          Promise.resolve(1)
            .finally(() => { count++; })
            .finally(() => { count++; })
            .finally(() => { count++; });
;
checkAsync(function () {
return count;
}, "3");

;__ce.end(undefined, $DONE);
