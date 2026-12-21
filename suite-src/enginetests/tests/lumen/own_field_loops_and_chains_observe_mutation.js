/*---
description: lumen own_field_loops_and_chains_observe_mutation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function sum(o) {
            let n=0;
            for(let i=0;i<80;i++) n+=o.x;
            return n;
        }
        function chain(o){return o.child.x;}
        let o={x:3}, parent={child:o}, total=0, reads=0;
        for(let i=0;i<150;i++) {o.x=i; total+=sum(o)+chain(parent);}
        Object.defineProperty(o,'x',{get(){return ++reads;},configurable:true});
        total+=sum(o)+chain(parent);
        delete o.x;
        Object.setPrototypeOf(o,{x:7});
        total+=sum(o)+chain(parent);
        parent.child={x:parent};
        checkEval([total,reads,chain(parent)===parent].join(','), "909063,81,true");
    

;__ce.end(undefined);
