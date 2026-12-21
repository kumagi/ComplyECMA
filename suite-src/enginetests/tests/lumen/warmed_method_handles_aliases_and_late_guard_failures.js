/*---
description: lumen warmed_method_handles_aliases_and_late_guard_failures
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function dot(v) { return this.x*v.x + this.y*v.y; }
        function caller(a,b) {return a.dot(b);}
        function drive(a,b) {
            let sum=0;
            for(let i=0;i<500;i++) sum+=caller(a,b);
            return sum;
        }
        let a={x:2,y:3,dot}, b={x:5,y:7}, hits=0;
        let out=[drive(a,b),caller(a,a),caller(a,{x:8,y:9})];
        Object.defineProperty(b,'y',{get(){hits++;return 4;}});
        out.push(caller(a,b),hits);
        Object.defineProperty(a,'x',{get(){hits++;throw 'x';}});
        try {caller(a,b);}catch(e){out.push(e,hits);}
        a.dot=function(v){return v.y+10;};
        out.push(caller(a,b),hits);
        checkEval(out.join(','), "15500,13,43,22,1,x,2,14,3");
    

;__ce.end(undefined);
