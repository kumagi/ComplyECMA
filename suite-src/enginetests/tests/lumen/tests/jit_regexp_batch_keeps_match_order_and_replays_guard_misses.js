/*---
description: lumen tests::jit_regexp_batch_keeps_match_order_and_replays_guard_misses
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function exerciseMany() {
                var a = [], b = [], c = [], re = /A(\d+)/, search = /B(\d+)/g, end = /C(\d+)/;
                function scan(n) {
                    for (var i = 0; i < n; i++) {
                        re.exec(a[i]);
                        b[i].replace(search, "");
                        end.exec(c[i]);
                    }
                    return RegExp.$1;
                }
                for (var k=0; k<40; k++) {
                    a.push("A" + k);
                    b.push("B" + (100+k));
                    c.push("C" + (200+k));
                }
                for (var j=0; j<100; j++) {
                    search.lastIndex = 7;
                    if (scan(40) !== "239" || search.lastIndex !== 0) throw "reset";
                }
                c[39] = "none";
                for (var j=0; j<50; j++) if (scan(40) !== "139") throw "last column";
                b[39] = "none";
                for (var j=0; j<50; j++) if (scan(40) !== "39") throw "order";
                if (scan(20) !== "219") throw "bound";
                re = /B(\d+)/;
                if (scan(40) !== "238") throw "program";
                var count = 0;
                Object.defineProperty(c, 39, {get:function(){count++; return "C501";}});
                if (scan(40) !== "501" || count !== 1) throw "accessor";
                return "ok";
            }
            checkEval(exerciseMany(), "ok");
            

;__ce.end(undefined);
