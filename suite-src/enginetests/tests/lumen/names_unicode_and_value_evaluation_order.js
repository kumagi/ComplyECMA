/*---
description: lumen names_unicode_and_value_evaluation_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }

        let trace='';
        function make() { return {['x']:(trace+='a',1),['😀']:(trace+='b',2),['fn']:()=>3}; }
        for(let i=0;i<300;i++) {
            trace=''; const o=make();
            assert(trace==='ab' && o.x===1 && o['😀']===2 && o.fn.name==='fn' && o.fn()===3);
        }
        function dynamic() { return {[(trace+='k','x')]:(trace+='v',1)}; }
        trace=''; assert(dynamic().x===1 && trace==='kv');
    
checkEval('passed', "passed");

;__ce.end(undefined);
