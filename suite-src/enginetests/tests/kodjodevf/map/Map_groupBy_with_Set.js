/*---
description: js_interpreter map::Map_groupBy_with_Set
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const items = new Set([1, 2, 3, 4, 5, 6]);
        const grouped = Map.groupBy(items, (item) => item % 2 === 0 ? 'even' : 'odd');
;
checkEval(grouped.get("even").length, "3");
checkEval(grouped.get("odd").length, "3");

;__ce.end(undefined);
