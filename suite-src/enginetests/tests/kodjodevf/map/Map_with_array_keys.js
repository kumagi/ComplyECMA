/*---
description: js_interpreter map::Map_with_array_keys
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const map = new Map();
        const arr1 = [1, 2, 3];
        const arr2 = ['a', 'b'];
        map.set(arr1, 'array1');
        map.set(arr2, 'array2');
;
checkEval(map.get(arr1), "array1");
checkEval(map.get(arr2), "array2");
checkEval(map.size, "2");

;__ce.end(undefined);
