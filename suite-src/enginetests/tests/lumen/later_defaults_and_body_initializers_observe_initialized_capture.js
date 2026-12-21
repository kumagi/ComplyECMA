/*---
description: lumen later_defaults_and_body_initializers_observe_initialized_capture
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function later(x={}, y=x) { return [() => x,y]; }
        function hoisted(x={}) { function read() { return x; } return read; }
        function overwrite(x={}) { const read=()=>x; x={changed:true}; return read; }
        for(let i=0;i<300;i++) {
            const pair=later(); assert(pair[0]()===pair[1]);
            const obj={}; assert(hoisted(obj)()===obj && typeof hoisted()()==='object');
            assert(overwrite()().changed);
        }
    
checkEval('passed', "passed");

;__ce.end(undefined);
