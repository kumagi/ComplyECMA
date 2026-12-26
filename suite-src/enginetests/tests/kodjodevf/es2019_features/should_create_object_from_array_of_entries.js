/*---
description: js_interpreter es2019_features::should_create_object_from_array_of_entries
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const entries = [['a', 1], ['b', 2], ['c', 3]];
          const obj = Object.fromEntries(entries);
          checkEval(JSON.stringify(obj), "{\"a\":1,\"b\":2,\"c\":3}");
        

;__ce.end(undefined);
