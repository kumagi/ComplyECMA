/*---
description: js_interpreter es2018_features::should_cleanup_resources_after_success
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
          let resource = null;
          let cleaned = false;
          
          function acquire() {
            resource = 'acquired';
            return Promise.resolve(resource);
          }
          
          function cleanup() {
            cleaned = true;
            resource = null;
          }
          
          acquire()
            .finally(() => cleanup());
;
checkAsync(function () {
return cleaned;
}, "true");

;__ce.end(undefined, $DONE);
