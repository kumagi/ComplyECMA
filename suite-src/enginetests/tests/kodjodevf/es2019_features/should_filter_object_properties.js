/*---
description: js_interpreter es2019_features::should_filter_object_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {a: 1, b: 2, c: 3, d: 4};
          const filtered = Object.fromEntries(
            Object.entries(obj).filter(([k, v]) => v % 2 === 0)
          );
          checkEval(JSON.stringify(filtered), "{\"b\":2,\"d\":4}");
        

;__ce.end(undefined);
