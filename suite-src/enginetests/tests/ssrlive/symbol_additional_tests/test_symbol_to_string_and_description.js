/*---
description: ssrlive/javascript symbol_additional_tests::test_symbol_to_string_and_description
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let a = Symbol('my-desc');
            let b = Symbol();
            let s1 = a.toString();
            let s2 = b.toString();
            let d1 = a.description;
            let d2 = b.description;
            checkEval(s1 + '|' + s2 + '|' + (typeof d1) + '|' + (typeof d2), "Symbol(my-desc)|Symbol()|string|undefined");
        

;__ce.end(undefined);
