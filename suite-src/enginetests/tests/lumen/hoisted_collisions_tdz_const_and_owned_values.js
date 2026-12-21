/*---
description: lumen hoisted_collisions_tdz_const_and_owned_values
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }
function runChecks() { 
        function make(arg) { var arg; function arg() { return 9; } return ()=>arg; }
        function tdz() {
            const read=()=>later;
            let threw=false;
            try { read(); } catch(e) { threw=e instanceof ReferenceError; }
            const later={value:7};
            return [threw,read,()=>{try {later=1;}catch(e){return e instanceof TypeError;}}];
        }
        function big(v) { let x=v; const read=()=>x; x=x+1n; return read(); }
        for(let i=0;i<300;i++) {
            assert(make(3)()()===9);
            const result=tdz();
            assert(result[0] && result[1]().value===7 && result[2]());
            assert(big(9007199254740992n)===9007199254740993n);
        }
     } runChecks();
checkEval('passed', "passed");

;__ce.end(undefined);
