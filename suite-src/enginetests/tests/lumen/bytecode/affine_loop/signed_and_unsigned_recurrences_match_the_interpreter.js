/*---
description: lumen bytecode::affine_loop::tests::signed_and_unsigned_recurrences_match_the_interpreter
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function mix(x, n) {
                for (var i = -3; i < n; i++) x = (19 - Math.imul(7, x + 5)) >>> 0;
                return x + ":" + i;
            }
            function signed(x, n) {
                for (var i = 0; i < n; i++) x = Math.imul(x, 4294967295);
                return x;
            }
            function shift(x, n) {
                for (var i = 1; i < n; i++) x = (x + (x << 5) - 97) | 0;
                return x;
            }
            var out = [];
            for (var n of [-4,-2,0,1,2,7,32,255,513,5.5]) {
                out.push(mix(4294967295,n),signed(-2147483647,n),shift(2147483647,n));
            }
            checkEval(out.join(","), "4294967295:-3,-2147483647,2147483647,4294967287:-2,-2147483647,2147483647,4294966951:0,-2147483647,2147483647,2399:1,2147483647,2147483647,4294950487:2,-2147483647,2147483518,282475247:7,2147483647,1236220697,3681153447:32,-2147483647,1062857280,1046370351:255,2147483647,-1939787871,2656942431:513,2147483647,-1497948673,4254613687:6,-2147483647,1989719098");
        

;__ce.end(undefined);
