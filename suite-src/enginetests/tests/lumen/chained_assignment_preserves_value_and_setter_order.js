/*---
description: lumen chained_assignment_preserves_value_and_setter_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function assign(o,v) { "use strict"; return o.a=o.b=o.c=v; }
        let o={a:1,b:2,c:3};
        for(let i=0;i<3000;i++){
            let v=[true,false,null,undefined,-0,17,NaN,'x',o][i%9];
            if(!Object.is(assign(o,v),v) || !Object.is(o.a,v) ||
               !Object.is(o.b,v) || !Object.is(o.c,v))throw 1;
        }
        let log=[];
        Object.defineProperty(o,'c',{set(v){log.push('c'+v);}});
        Object.defineProperty(o,'b',{set(v){log.push('b'+v); throw 74;}});
        let before=o.a;
        try {assign(o,21);throw 2;}catch(e){if(e!==74)throw e;}
        if(log.join()!=='c21,b21'||o.a!==before)throw 3;
        checkEval('passed', "passed");
        

;__ce.end(undefined);
