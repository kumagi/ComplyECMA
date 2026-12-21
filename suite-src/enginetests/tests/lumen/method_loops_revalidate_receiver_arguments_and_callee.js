/*---
description: lumen method_loops_revalidate_receiver_arguments_and_callee
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/

        "use strict";
        function plus(i) { return this.x+i; }
        function dot(v) { return this.x*v.x+this.y*v.y+v.x; }
        function varying(o,n) {
            let sum=0;
            for(let i=0;i<n;i++) sum+=o.plus(i);
            return sum;
        }
        function fixed(o,v,n) {
            let sum=0;
            for(let i=0;i<n;i++) sum+=o.dot(v);
            return sum;
        }
        let hits=0, o={x:2,y:3,plus,dot}, v={x:4,y:5};
        for(let k=0;k<150;k++){varying(o,10);fixed(o,v,10)}
        let out=[varying(o,50),fixed(o,v,50)];
        o.x=11;v.y=-2;out.push(varying(o,16),fixed(o,v,16));
        Object.defineProperty(v,"x",{get(){return ++hits}});
        out.push(fixed(o,v,8),hits);
        Object.defineProperty(o,"x",{get(){return ++hits}});
        out.push(varying(o,8),hits);
        o.plus=function(i){hits++;return i-7};
        out.push(varying(o,8),hits);
        let next={plus,x:5}, current={x:0,plus};
        Object.defineProperty(current,"x",{get(){current=next;return 4}});
        function replace(n) {
            let sum=0;
            for(let i=0;i<n;i++) sum+=current.plus(i);
            return sum;
        }
        out.push(replace(8));
        checkEval(out.join("|"), "1325|1350|296|672|728|16|192|24|-28|32|67");
    

;__ce.end(undefined);
