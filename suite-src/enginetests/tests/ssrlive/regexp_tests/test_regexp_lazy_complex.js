/*---
description: ssrlive/javascript regexp_tests::test_regexp_lazy_complex
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval((function(){
            var s = 'abcccxbcc';
            // 'a' followed by one or more 'bc+' groups, lazily, then 'x'
            var r = /a(bc+)+?x/;
            var m = r.exec(s);
            return m ? m[0] : 'nomatch';
        })(), "abcccx");
        

;__ce.end(undefined);
