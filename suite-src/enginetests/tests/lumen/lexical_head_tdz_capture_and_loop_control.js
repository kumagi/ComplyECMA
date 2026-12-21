/*---
description: lumen lexical_head_tdz_capture_and_loop_control
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function tdz(o) { const k=o; for(const k in k) return k; }
        function captured(o) { const out=[]; for(const k in o) out.push(()=>k); return out.map(f=>f()).join(','); }
        function flow(o) { let s=''; outer: for(let i=0;i<2;i++) {
            for(const k in o) { if(k==='a') continue; s+=k; if(k==='b') continue outer; }
        } return s; }
        function early(o) { for(let k in o) return k; return 'empty'; }
        for(let i=0;i<100;i++) {
            try { tdz({}); assert(false); } catch(e) { assert(e instanceof ReferenceError); }
            assert(captured({a:1,b:2})==='a,b' && flow({a:1,b:2,c:3})==='bb');
            assert(early({x:1})==='x' && early({})==='empty');
        }
    
checkEval('passed', "passed");

;__ce.end(undefined);
