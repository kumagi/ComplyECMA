/*---
description: lumen bytecode::write_strictness::tests::unresolved_name_writes_keep_strictness_and_restore_it_after_errors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('write strictness');} 
            globalThis.targetName=0;
            function sloppyWrite(){targetName=1;}
            function strictWrite(){'use strict';targetName=2;}
            function strictCaller(){'use strict';sloppyWrite();}
            function sloppyCaller(){strictWrite();}
            function warm(){for(let i=0;i<500;i++){strictCaller();sloppyCaller();}}
            warm();delete globalThis.targetName;
            strictCaller();assert(targetName===1);delete globalThis.targetName;
            let threw=false;try{sloppyCaller();}catch(e){threw=e instanceof ReferenceError;}assert(threw);
            afterError=3;assert(globalThis.afterError===3);
            function strictParent(){'use strict';strictCaller();let failed=false;
                try{stillMissing=1;}catch(e){failed=e instanceof ReferenceError;}return failed;}
            assert(strictParent());
        ; checkEval('passed', "passed");

;__ce.end(undefined);
