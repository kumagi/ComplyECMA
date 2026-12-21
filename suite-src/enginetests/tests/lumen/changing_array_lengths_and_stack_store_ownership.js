/*---
description: lumen changing_array_lengths_and_stack_store_ownership
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function run(o,x) {
            let total=0;
            for(let i=0;i<20;i++) {
                total+=o.items.length;
                o.child.x=x;
            }
            return total;
        }
        let child={x:0}, o={child,items:[1,2,3]};
        let r=[run(o,1)];
        child.x=child;
        o.items.length=1000;
        r.push(run(o,child),child.x===child);
        o.items.length=1;
        r.push(run(o,7),child.x);
        let hits=0;
        o.items={get length(){return ++hits}};
        Object.defineProperty(child,'x',{set(v){hits+=v}});
        r.push(run(o,2),hits);
        checkEval(r.join('/'), "60/20000/true/20/7/590/60");
    

;__ce.end(undefined);
