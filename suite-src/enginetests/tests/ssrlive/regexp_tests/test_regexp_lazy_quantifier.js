/*---
description: ssrlive/javascript regexp_tests::test_regexp_lazy_quantifier
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval((function(){
            var s = 'a111b222b';
            var r = /a.*?b/;
            var m = r.exec(s);
            return m ? m[0] : 'nomatch';
        })(), "a111b");
        

;__ce.end(undefined);
