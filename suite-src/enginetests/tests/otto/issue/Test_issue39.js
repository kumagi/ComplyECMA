/*---
description: otto issue::Test_issue39
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var abc = 0, def = [], ghi = function() {
                if (abc < 10) return ++abc;
                return undefined;
            }
            for (var jkl; (jkl = ghi());) def.push(jkl);
            def;
;

            var abc = ["1", "2", "3", "4"];
            var def = [];
            for (var ghi; (ghi = abc.shift());) {
                def.push(ghi);
            }
            checkEval(def, "1,2,3,4");
        

;__ce.end(undefined);
