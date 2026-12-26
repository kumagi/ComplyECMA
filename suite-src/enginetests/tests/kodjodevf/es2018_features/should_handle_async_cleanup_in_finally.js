/*---
description: js_interpreter es2018_features::should_handle_async_cleanup_in_finally
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
          let cleanupDone = false;
          Promise.resolve(42)
            .finally(() => {
              return Promise.resolve().then(() => {
                cleanupDone = true;
              });
            });
;
checkAsync(function () {
return cleanupDone;
}, "true");

;__ce.end(undefined, $DONE);
