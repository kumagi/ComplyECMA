/*---
description: lumen tests::jit_regexp_array_guard_rechecks_elements_bounds_and_program
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function exercise() {
                var data = [], pattern = /item-(\d+)/, reads = 0;
                function scan(n) {
                    for (var i = 0; i < n; i++) pattern.exec(data[i]);
                    return RegExp.$1;
                }
                for (var j=0; j<100; ++j) data.push("item-" + j);
                for (var j=0; j<100; ++j) if (scan(100) !== "99") throw "warm";
                data[99] = "miss";
                if (scan(100) !== "98" || scan(35) !== "34") throw "length";
                pattern = /item-(\d)\d/;
                if (scan(100) !== "9") throw "program";
                for (var j=0; j<50; ++j) scan(100);
                Object.defineProperty(data,99,{get:function(){ ++reads; return "item-21"; }});
                if (scan(100) !== "2" || reads !== 1) throw "getter";
                pattern.exec = function(){ ++reads; };
                scan(100);
                if (reads !== 102) throw "replacement";
                return "ok";
            }
            checkEval(exercise(), "ok");
            

;__ce.end(undefined);
