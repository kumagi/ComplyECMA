/*---
description: lumen jit::kernels::graph::tests::ordinary_lexical_errors_discard_partial_record_writes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var q={front:{x:1}},fail=false;
        function compute(q,fail){
          for(let i=0;i<2;i++){
            q.front.x++;
            if(fail)return late;
            let late=3;
          }
        }
        for(var warm=0;warm<40;warm++)compute(q,false)
;
checkEval(q.front.x, "81");
checkEval((0, eval)("try{compute(q,true)}catch(e){e.name}"), "ReferenceError");

;__ce.end(undefined);
