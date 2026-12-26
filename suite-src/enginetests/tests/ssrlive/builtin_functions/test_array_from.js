/*---
description: ssrlive/javascript builtin_functions::test_array_from
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let arr = Array();
            let arr2 = arr.push(1);
            let arr3 = arr.push(2);
            let res = Array.from(arr);
            checkEval(res.length === 2 && res[0] === 1 && res[1] === 2, "true");
            

;__ce.end(undefined);
