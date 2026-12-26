/*---
description: ssrlive/javascript symbol_additional_tests::test_string_object_symbol_iterator_callable
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let s = new String('xy');
            let it = s[Symbol.iterator]();
            let a = it.next().value + it.next().value;
            checkEval(a, "xy");
        

;__ce.end(undefined);
