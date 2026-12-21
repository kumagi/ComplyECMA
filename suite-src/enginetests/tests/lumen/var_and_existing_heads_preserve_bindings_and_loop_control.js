/*---
description: lumen var_and_existing_heads_preserve_bindings_and_loop_control
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function declared(o) {
            let s=''; var k='initial';
            for(var k in o) { if(k==='a') continue; s+=k; if(k==='b') break; }
            return s+':'+k;
        }
        function existing(o) { let k='initial', s=''; for(k in o) s+=k; return s+':'+k; }
        function captured(o) { let k='initial'; const read=()=>k; for(k in o) {} return read(); }
        function shared(o) { const out=[]; for(var k in o) out.push(()=>k); return out.map(f=>f()).join(','); }
        function nested(o) { let k, out=''; outer: for(let i=0;i<2;i++) {
            for(k in o) { if(k==='a') continue; out+=k; continue outer; }
        } return out+':'+k; }
        for(let i=0;i<100;i++) {
            assert(declared({a:1,b:2,c:3})==='b:b' && declared({})===':initial');
            assert(existing({a:1,b:2})==='ab:b' && existing({})===':initial');
            assert(captured({a:1,b:2})==='b' && captured({})==='initial');
            assert(shared({a:1,b:2})==='b,b' && nested({a:1,b:2,c:3})==='bb:b');
        }
    
checkEval('passed', "passed");

;__ce.end(undefined);
