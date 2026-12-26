/*---
description: ssrlive/javascript regexp_tests::test_regexp_sticky_behavior
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval((function(){
            var s = 'abc 123 xyz';
            var r = new RegExp('\\d+','y');
            r.lastIndex = 4; // position of '1'
            var m = r.exec(s);
            return m ? m[0] : 'nomatch';
        })(), "123");
        

;__ce.end(undefined);
