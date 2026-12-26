/*---
description: ssrlive/javascript symbol_additional_tests::test_array_symbol_iterator_callable
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let a = [1,2,3];
            let iter = a[Symbol.iterator]();
            let s = 0;
            s = s + iter.next().value;
            s = s + iter.next().value;
            s = s + iter.next().value;
            checkEval(s, "6");
        

;__ce.end(undefined);
