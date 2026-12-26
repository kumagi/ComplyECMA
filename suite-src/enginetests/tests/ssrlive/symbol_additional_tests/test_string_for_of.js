/*---
description: ssrlive/javascript symbol_additional_tests::test_string_for_of
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let s = "abc";
            let acc = "";
            for (let ch of s) { acc = acc + ch; }
            checkEval(acc, "abc");
        

;__ce.end(undefined);
