/*---
description: lumen interpreter::constructor_body::tests::hot_construction_does_not_bypass_field_initializers_or_their_errors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('constructor assertion');} 
            let fields=0,bodies=0,fail=false;
            function field(){fields++;if(fail)throw new Error('field');return fields;}
            class Base {x=field();constructor(){bodies++;this.y=2;}}
            globalThis.CompiledBase=Base;
            for(let n=0;n<200;n++)assert(new Base().y===2);
            fail=true;let rejected=false;
            try{new Base();}catch(e){rejected=e.message==='field';}
            assert(rejected && fields===201 && bodies===200);
            fail=false;assert(new Base().x===202 && bodies===201);
        ; checkEval('passed', "passed");

;__ce.end(undefined);
