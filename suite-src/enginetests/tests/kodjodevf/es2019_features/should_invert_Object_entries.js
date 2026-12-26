/*---
description: js_interpreter es2019_features::should_invert_Object_entries
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const original = {x: 1, y: 2, z: 3};
          const entries = Object.entries(original);
          const inverted = Object.fromEntries(entries);
          checkEval(JSON.stringify(inverted), "{\"x\":1,\"y\":2,\"z\":3}");
        

;__ce.end(undefined);
