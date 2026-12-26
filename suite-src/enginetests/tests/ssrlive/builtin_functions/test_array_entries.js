/*---
description: ssrlive/javascript builtin_functions::test_array_entries
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let arr = Array();
            arr.push(1);
            arr.push(2);
            let entries = Array.from(arr.entries());
            checkEval(JSON.stringify(entries), "[[0,1],[1,2]]");
            

;__ce.end(undefined);
