/*---
description: lumen interpreter::constructor_body::tests::private_members_and_escaped_callbacks_keep_their_instance
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('constructor assertion');} 
            class Base {
                #value=7;
                read(){return this.#value;}
                constructor(options={}){this.options=options;this.callback=()=>this.read();}
            }
            globalThis.CompiledBase=Base;
            const keep=[];for(let n=0;n<500;n++)keep.push(new Base());
            assert(keep[0].callback()===7 && keep[499].callback()===7);
            assert(keep[0].options!==keep[1].options);
            let rejected=false;try{new Base(null).options.value;}catch(e){rejected=e instanceof TypeError;}assert(rejected);
            assert(new Base().callback()===7);
        ; checkEval('passed', "passed");

;__ce.end(undefined);
