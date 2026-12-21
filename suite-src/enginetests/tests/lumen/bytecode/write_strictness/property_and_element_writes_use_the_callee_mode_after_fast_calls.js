/*---
description: lumen bytecode::write_strictness::tests::property_and_element_writes_use_the_callee_mode_after_fast_calls
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('write strictness');} 
            function sloppyWrite(o,k){o.x=2;return o.x}
            function strictWrite(o,k){'use strict';o.x=2;return o.x}
            function strictCaller(o){'use strict';return sloppyWrite(o,'x');}
            function sloppyCaller(o){return strictWrite(o,'x');}
            function warm(){for(let i=0;i<500;i++){strictCaller({x:1});sloppyCaller({x:1});}}
            warm();
            const frozen=Object.freeze({x:1});
            assert(strictCaller(frozen)===1 && frozen.x===1);
            let threw=false;try{sloppyCaller(frozen);}catch(e){threw=e instanceof TypeError;}assert(threw);
            const proxy=new Proxy({x:1},{set(){return false;}});
            assert(strictCaller(proxy)===1 && proxy.x===1);
            threw=false;try{sloppyCaller(proxy);}catch(e){threw=e instanceof TypeError;}assert(threw);
        ; checkEval('passed', "passed");

;__ce.end(undefined);
