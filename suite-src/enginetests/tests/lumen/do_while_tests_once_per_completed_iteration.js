/*---
description: lumen do_while_tests_once_per_completed_iteration
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function copy(a) {
            let i=0, seen=[];
            outer: do {
                if (i===1) continue outer;
                seen.push(a[i]);
                if (i===3) break;
            } while (++i < a.length);
            return i + ':' + seen.join(',');
        }
        if (copy([4,5,6,7,8]) !== '3:4,6,7') throw Error('loop');
        if (copy([4,5,6]) !== '3:4,6') throw Error('exit');
        checkEval('passed', "passed");
        

;__ce.end(undefined);
