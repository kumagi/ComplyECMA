/*---
description: js_interpreter map::Map_initialization_with_iterable
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const map = new Map([
          ['key1', 'value1'],
          ['key2', 'value2'],
          [42, 'number key']
        ]);
;
checkEval(map.get("key1"), "value1");
checkEval(map.get("key2"), "value2");
checkEval(map.get(42), "number key");
checkEval(map.size, "3");

;__ce.end(undefined);
