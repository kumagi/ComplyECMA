/*---
description: js_interpreter es2019_features::should_work_with_Map
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const map = new Map([['foo', 'bar'], ['baz', 42]]);
          const obj = Object.fromEntries(map);
          checkEval(JSON.stringify(obj), "{\"foo\":\"bar\",\"baz\":42}");
        

;__ce.end(undefined);
