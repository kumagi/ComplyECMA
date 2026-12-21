/*---
description: lumen indexed_search_prefix_rechecks_storage_and_replays_aliases_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw Error('assertion failed'); }
             function run() { 
        var rows = [], re = /([a-z])/g, alias = re;
        function scan(n) {
            for (var i = 0; i < n; i++) {
                re.exec(rows[i]);
                alias.exec(rows[i]);
            }
        }
        for (var k = 0; k < 32; k++) rows.push("abc");
        for (var j = 0; j < 50; j++) {
            re.lastIndex = 0;
            scan(31);
            assert(re.lastIndex === 2 && RegExp.$1 === "b");
        }
        rows = [0];
        for (var m = 0; m < 32; m++) rows[m] = "xyz";
        re.lastIndex = 0;
        scan(31);
        assert(re.lastIndex === 2 && RegExp.$1 === "y");
        var reads = 0;
        Object.defineProperty(rows, "31", {get() {
            reads++;
            if (reads === 1) {
                assert(re.lastIndex === 2 && RegExp.$1 === "y");
                return "123q";
            }
            assert(re.lastIndex === 4 && RegExp.$1 === "q");
            throw 17;
        }});
        re.lastIndex = 0;
        scan(31);
        assert(reads === 0);
        re.lastIndex = 0;
        try { scan(32); throw 18; } catch (e) { assert(e === 17); }
        assert(reads === 2 && re.lastIndex === 4);
         } run(); checkEval('passed', "passed");

;__ce.end(undefined);
