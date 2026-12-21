/*---
description: lumen throws_captures_and_tdz_keep_original_semantics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion failed'); }
             
        function fail(x) { throw x; }
        function caught(x) { try { fail(x); } catch(e) { return e===x; } }
        function captured(x) { const f=()=>x; const y=x; return f()===y; }
        function tdz() { return x; let x=1; }
        for(let i=0;i<300;i++) {
            assert(caught({}) && captured({}));
            try { tdz(); assert(false); } catch(e) { assert(e instanceof ReferenceError); }
            const token={};
            try { fail(token); assert(false); } catch(e) { assert(e===token); }
        }
    
checkEval('passed', "passed");

;__ce.end(undefined);
