/*---
description: js_interpreter map::Map_groupBy_with_different_key_types
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const items = ['apple', 'banana', 'cherry', 'date'];
        const grouped = Map.groupBy(items, (item) => item.length);
;
checkEval(grouped.get(5).length, "1");
checkEval(grouped.get(6).length, "2");
checkEval(grouped.get(4).length, "1");

;__ce.end(undefined);
