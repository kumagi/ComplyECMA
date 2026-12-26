/*---
description: js_interpreter es2020_features::should_distinguish_from_OR_operator
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const a = 0;
          const withOr = a || 42;
          const withCoalesce = a ?? 42;
          checkEval(withOr + ',' + withCoalesce, "42,0");
        

;__ce.end(undefined);
