/*---
description: ssrlive/javascript symbol_additional_tests::test_symbol_to_string_tag
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let tag = Symbol.toStringTag;
            let o = {};
            o[tag] = 'MyTag';
            checkEval(o.toString(), "[object MyTag]");
        

;__ce.end(undefined);
