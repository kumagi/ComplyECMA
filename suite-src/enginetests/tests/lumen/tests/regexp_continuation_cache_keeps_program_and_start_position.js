/*---
description: lumen tests::regexp_continuation_cache_keeps_program_and_start_position
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let s = 'a1 b2 c3', r = /([a-z])\d/g, other = /(\d)/g, out = [];
        for (let n = 0; n < 3; n++) {
            out.push(s.replace(r, '!'), RegExp.$1);
            r.lastIndex = 5;
            out.push(r.test(s), RegExp.$1, r.lastIndex);
            out.push(s.replace(other, '?'), RegExp.$1);
        }
        checkEval(out.join('|'), "! ! !|c|true|c|8|a? b? c?|3|! ! !|c|true|c|8|a? b? c?|3|! ! !|c|true|c|8|a? b? c?|3");
        

;__ce.end(undefined);
