/*---
description: lumen fresh_defaults_and_explicit_arguments_keep_identity
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function object(x={}) { return () => x; }
        function array(x=[]) { return () => x; }
        function number(x=7) { return () => ++x; }
        const supplied={};
        for(let i=0;i<300;i++) {
            const a=object(), b=object(undefined);
            assert(a()===a() && a()!==b() && object(supplied)()===supplied);
            assert(object(null)()===null && object(false)()===false);
            assert(array()()!==array()());
            const n=number(); assert(n()===8 && n()===9);
        }
    
checkEval('passed', "passed");

;__ce.end(undefined);
