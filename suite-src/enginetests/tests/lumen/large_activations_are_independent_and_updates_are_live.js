/*---
description: lumen large_activations_are_independent_and_updates_are_live
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }
function runChecks() { 
        function make(seed) {
            let a=seed,b=2,c=3,d=4,e=5,f=6,g=7,h=8,i=9,j=10;
            return {read:()=>a+b+c+d+e+f+g+h+i+j,write:(v)=>{a=v;}};
        }
        for(let i=0;i<300;i++) {
            const a=make(1),b=make(11);
            assert(a.read()===55 && b.read()===65);
            a.write(20);
            assert(a.read()===74 && b.read()===65);
        }
     } runChecks();
checkEval('passed', "passed");

;__ce.end(undefined);
