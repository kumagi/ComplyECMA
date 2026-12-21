/*---
description: lumen escaping_objects_identity_and_dead_coercions
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function make(x){let p={x:x,y:x+1};return p;}
        function calc(x,y){
            let unused=x*y;
            let p={x:y+1,y:y-1};
            return p.x*p.y;
        }
        let first=make(1), second=make(1), hits=0;
        first.x=4;
        for(let i=0;i<150;i++) calc(i,4);
        let v=calc({valueOf(){hits++;return 1;}},4);
        let r=[v,hits,first===second,first.x,second.x];
        try{calc(3n,4);}catch(e){r.push(e.name);}
        checkEval(r.join(','), "15,1,false,4,1,TypeError");
    

;__ce.end(undefined);
