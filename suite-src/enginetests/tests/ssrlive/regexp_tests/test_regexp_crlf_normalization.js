/*---
description: ssrlive/javascript regexp_tests::test_regexp_crlf_normalization
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval((function(){
            try {
                var r = new RegExp('o\\nw','gR');
                return 'no error';
            } catch(e) {
                return e instanceof SyntaxError ? 'SyntaxError' : 'other';
            }
        })(), "SyntaxError");
        

;__ce.end(undefined);
