/*---
description: js_interpreter es2018_features::should_spread_multiple_times_in_same_literal
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const a = { x: 1 };
          const b = { y: 2 };
          const c = { z: 3 };
          const merged = { ...a, middle: 5, ...b, ...c };
          checkEval(merged.x + merged.middle + merged.y + merged.z, "11");
        

;__ce.end(undefined);
