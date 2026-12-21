/*---
description: lumen bytecode::write_strictness::tests::read_only_array_elements_and_length_keep_strict_write_errors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('write strictness');} 
            function sloppyWrite(o){o[0]=2;return o[0];}
            function strictWrite(o){'use strict';o[0]=2;return o[0];}
            function strictCaller(o){'use strict';return sloppyWrite(o);}
            function sloppyCaller(o){return strictWrite(o);}
            function warm(){for(let i=0;i<500;i++){strictCaller([1]);sloppyCaller([1]);}}
            warm();const array=Object.freeze([1]);assert(strictCaller(array)===1);
            let threw=false;try{sloppyCaller(array);}catch(e){threw=e instanceof TypeError;}assert(threw);
            const empty=[];Object.defineProperty(empty,'length',{writable:false});
            assert(strictCaller(empty)===undefined);
            threw=false;try{sloppyCaller(empty);}catch(e){threw=e instanceof TypeError;}assert(threw);
        ; checkEval('passed', "passed");

;__ce.end(undefined);
