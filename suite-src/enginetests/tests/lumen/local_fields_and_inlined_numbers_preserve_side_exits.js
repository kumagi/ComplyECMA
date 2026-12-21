/*---
description: lumen local_fields_and_inlined_numbers_preserve_side_exits
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function distance(x,y) {
            const p={x:x,y:y};
            return p.x*p.x+p.y*p.y;
        }
        function arith(a,b) { return (a+b)*(a+b)-a/b; }
        function caller(n) {return distance(n,3) + arith(n,2);}
        function warm() {
            let s=0;
            for(let i=0;i<400;i++) s+=caller(i);
            return s;
        }
        let hits=0, obj={valueOf(){hits++;return 9;}};
        let r=[warm(),caller(obj),hits,caller("3"),caller(-0),caller(NaN)];
        distance=function(x,y){return x-y};
        r.push(caller(15),caller(2));
        checkEval(r.join('/'), "42791300/206.5/5/1040.5/13/NaN/293.5/14");
    

;__ce.end(undefined);
