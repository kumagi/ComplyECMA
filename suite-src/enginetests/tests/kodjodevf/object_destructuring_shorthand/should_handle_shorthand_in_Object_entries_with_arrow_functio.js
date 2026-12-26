/*---
description: js_interpreter object_destructuring_shorthand::should_handle_shorthand_in_Object_entries_with_arrow_functio
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {a: 1, b: 2, c: 3};
        const result = Object.fromEntries(
          Object.entries(obj).map(([k, v]) => [k, v * 2])
        );
        checkEval(JSON.stringify(result), "{\"a\":2,\"b\":4,\"c\":6}");
      

;__ce.end(undefined);
