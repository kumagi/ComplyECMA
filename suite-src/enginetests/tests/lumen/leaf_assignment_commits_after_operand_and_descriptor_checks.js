/*---
description: lumen leaf_assignment_commits_after_operand_and_descriptor_checks
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function assign(o,v){ "use strict"; o.x=o.y+v; }
        function write(o,v){ return assign(o,v); }
        function inc(v){ this.x=this.x+v; }
        function call(o,v){ return o.inc(v); }
        let obj={x:0,y:5,inc}, log=[];
        for(let i=0;i<4000;i++) {
            if(write(obj,i)!==undefined || call(obj,2)!==undefined || obj.x!==i+7) throw 'result';
        }
        obj.x={old:true};
        write(obj,5);
        if(obj.x!==10) throw 'owner';
        write(obj,NaN);
        if(!Number.isNaN(obj.x))throw 'NaN';
        write(obj,{valueOf(){log.push(1);obj.x=12;return 2;}});
        if(obj.x!==7 || log.length!==1)throw 'conversion';
        Object.defineProperty(obj,"x",{get(){log.push(2);return 9;},set(v){log.push(v);}});
        call(obj,5);
        write(obj,6);
        if(log.join()!=="1,2,14,11")throw 'effects';
        Object.defineProperty(obj,'x',{value:8,writable:false});
        try { write(obj,1); throw 1; } catch(e){ if(!(e instanceof TypeError)) throw e; }
        checkEval('passed', "passed");
        

;__ce.end(undefined);
