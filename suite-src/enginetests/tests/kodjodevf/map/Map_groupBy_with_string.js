/*---
description: js_interpreter map::Map_groupBy_with_string
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const str = 'hello world';
        const grouped = Map.groupBy(str, (char) => char === ' ' ? 'space' : 'letter');
;
checkEval(grouped.get("letter").length, "10");
checkEval(grouped.get("space").length, "1");

;__ce.end(undefined);
