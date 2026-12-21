/*---
description: lumen numeric_loop_comparisons_updates_and_guard_misses
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function up(n) {
            let s=0, i=0;
            for (; i<n; i++) s+=i*i*0.5-i;
            return [s,i];
        }
        function down(n) {
            let s=0;
            while(n>=0) { s+=n/2; n--; }
            return [s,n];
        }
        function unordered(x) {
            let i=0;
            while (x>0) { i++; x=x/(2-i); x=x-x+1; }
            return i;
        }
        function add(s) {
            for(let i=0;i<=8;i++) s+=i;
            return s;
        }
        let calls=0;
        let limit={valueOf(){calls++;return 5;}};
        checkEval([up(50),up(0),up(limit),calls,down(7),down(NaN),unordered(1),
         add(0),add("prefix"),add(-0)].join("|"), "18987.5,50|0,0|5,5|6|14,-1|0,NaN|2|36|prefix012345678|36");
    

;__ce.end(undefined);
