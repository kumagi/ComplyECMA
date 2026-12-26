/*---
description: ssrlive/javascript regexp_tests::test_regexp_unicode_lastindex_u_flag
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval((function(){
            var s = 'a\uD83D\uDE00b'; // 'a' + 😀 + 'b'
            var r = new RegExp('.', 'gu');
            var matches = [];
            var m;
            while ((m = r.exec(s)) !== null) {
                matches.push(m[0]);
                matches.push(r.lastIndex);
            }
            // matches will be alternating values [match0, idx0, match1, idx1, ...]
            return JSON.stringify(matches);
        })(), "[\"a\",1,\"\ud83d\ude00\",3,\"b\",4]");
        

;__ce.end(undefined);
