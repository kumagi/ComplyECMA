/*---
description: js_interpreter map::Map_with_number_keys
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const map = new Map();
        map.set(42, 'forty-two');
        map.set(3.14, 'pi');
        map.set(0, 'zero');
;
checkEval(map.get(42), "forty-two");
checkEval(map.get(3.14), "pi");
checkEval(map.get(0), "zero");
checkEval(map.size, "3");

;__ce.end(undefined);
