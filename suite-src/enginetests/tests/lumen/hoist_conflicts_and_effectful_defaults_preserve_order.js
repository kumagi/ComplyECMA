/*---
description: lumen hoist_conflicts_and_effectful_defaults_preserve_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function conflict(x={}) { function x() { return 9; } return () => x; }
        let log='';
        function effect(x=(log+='a',{}), y=(log+='b',x)) { return () => y; }
        for(let i=0;i<100;i++) {
            assert(conflict()()()===9);
            log=''; assert(typeof effect()()==='object' && log==='ab');
        }
    
checkEval('passed', "passed");

;__ce.end(undefined);
