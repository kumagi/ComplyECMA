/*---
description: js_interpreter es2019_features::should_combine_multiple_ES2019_features
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const data = [[' a ', 1], [' b ', 2]];
        const obj = Object.fromEntries(
          data.flatMap(([k, v]) => [[k.trimStart().trimEnd(), v * 2]])
        );
        checkEval(JSON.stringify(obj), "{\"a\":2,\"b\":4}");
      

;__ce.end(undefined);
