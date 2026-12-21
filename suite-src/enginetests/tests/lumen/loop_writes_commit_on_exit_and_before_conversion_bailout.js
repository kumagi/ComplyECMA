/*---
description: lumen loop_writes_commit_on_exit_and_before_conversion_bailout
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let counter=30;
        function count(n) { for(let i=0;i<n;i++) counter--; return counter; }
        function update(o,n) { for(let i=0;i<n;i++) o.x=o.x+i; return o.x; }
        function bits(o,x) {
            let sum=0;
            for(let i=0;i<12;i++) {
                o.x=o.x+i;
                sum+=x^i;
                x*=100000;
            }
            return [sum,o.x];
        }
        function divide(o,n) { for(let i=0;i<n;i++) o.x=o.x/(i-2); return o.x; }
        let out=[count(12),count(0),count(9),update({x:2},12),bits({x:3},7),
                 divide({x:0},5),update(Object.freeze({x:3}),5)];
        let hits=0, v=1;
        let accessor={get x(){hits++;return v},set x(x){hits++;v=x}};
        out.push(update(accessor,8),hits);
        counter="5";out.push(count(3));
        checkEval(out.join("|"), "18|18|9|68|-2093258071,69|NaN|3|29|17|2");
    

;__ce.end(undefined);
