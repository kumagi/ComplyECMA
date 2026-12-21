/*---
description: lumen cached_batch_rechecks_fixed_and_indexed_inputs_in_execution_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw Error('assertion failed'); }
             function run() { 
        var rows = [], fixed = "b1", first = /a(\d+)/, second = /b(\d+)/;
        function scan(n) {
            for (var i = 0; i < n; i++) {
                first.exec(rows[i]);
                second.exec(fixed);
            }
            return RegExp.$1;
        }
        for (var i = 0; i < 12; i++) rows.push("a" + i);
        for (var j = 0; j < 40; j++) assert(scan(12) === "1");
        fixed = "miss";
        for (var j = 0; j < 40; j++) assert(scan(12) === "11");
        rows[11] = "miss";
        assert(scan(12) === "10");
        fixed = "b42";
        assert(scan(12) === "42");
        var reads = 0;
        Object.defineProperty(rows, "11", {get() {
            reads++;
            assert(RegExp.$1 === "42");
            fixed = "miss";
            return "a99";
        }});
        assert(scan(12) === "99" && reads === 1);
         } run(); checkEval('passed', "passed");

;__ce.end(undefined);
