/*---
description: js_interpreter es2018_features::should_work_like_try_finally_pattern
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
          let logs = [];
          
          function operation() {
            logs.push('start');
            return Promise.resolve(42);
          }
          
          operation()
            .then(value => {
              logs.push('success:' + value);
              return value;
            })
            .finally(() => {
              logs.push('cleanup');
            });
;
checkAsync(function () {
return logs.join(',');
}, "start,success:42,cleanup");

;__ce.end(undefined, $DONE);
