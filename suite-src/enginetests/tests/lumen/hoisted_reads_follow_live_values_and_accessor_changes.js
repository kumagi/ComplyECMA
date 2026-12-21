/*---
description: lumen hoisted_reads_follow_live_values_and_accessor_changes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var scale = 2;
        let bias = 3, hits = 0;
        function linear(n) {
            let sum=0;
            for(let i=0;i<n;i++) sum+=scale*i+bias;
            return sum;
        }
        function chain(root,n) {
            let sum=0;
            for(let i=0;i<n;i++) sum+=root.child.leaf.x;
            return sum;
        }
        const root={child:{leaf:{x:4}}};
        const out=[linear(40),chain(root,40)];
        scale=-1; bias=0.5; root.child={leaf:{x:8}};
        out.push(linear(40),chain(root,40));
        Object.defineProperty(root.child,"leaf",{get(){return {x:++hits}}});
        out.push(chain(root,12),hits);
        bias="a"; out.push(linear(4));
        checkEval(out.join("|"), "1680|160|-760|320|78|12|00a-1a-2a-3a");
    

;__ce.end(undefined);
