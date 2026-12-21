/*---
description: lumen jit::x64::numeric_call::flow::forward_edges_keep_exact_stack_types_and_original_inputs
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function choose(x,y,z){
                if(x===undefined)x=5;
                return x<y ? y+x : (x===z ? z : y);
            }
            function revise(x,y){
                x=x+y;
                if(x>0)return x*2;
                return x-3;
            }
            let log=[];
            for(let i=0;i<500;i++){
                if(choose(1,2,3)!==3 || choose(8,2,8)!==8 || choose(4,2,3)!==2) throw i;
                if(revise(2,3)!==10 || revise(-1,1)!==-3)throw i;
            }
            log.push(choose(undefined,6,7), choose(NaN,1,2), Object.is(choose(0,0,-0),-0));
            log.push(revise("1",2),revise({valueOf(){log.push("read"); return 2}},3));
            try{choose(1,{valueOf(){throw 17}},0)}catch(e){log.push(e)}
            checkEval(log.join(','), "11,1,true,read,24,10,17");
        

;__ce.end(undefined);
