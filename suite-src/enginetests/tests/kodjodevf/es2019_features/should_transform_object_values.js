/*---
description: js_interpreter es2019_features::should_transform_object_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {a: 1, b: 2, c: 3};
          const doubled = Object.fromEntries(
            Object.entries(obj).map(([k, v]) => [k, v * 2])
          );
          checkEval(JSON.stringify(doubled), "{\"a\":2,\"b\":4,\"c\":6}");
        

;__ce.end(undefined);
