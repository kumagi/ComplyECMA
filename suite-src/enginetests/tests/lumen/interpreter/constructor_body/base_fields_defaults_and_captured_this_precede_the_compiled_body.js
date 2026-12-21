/*---
description: lumen interpreter::constructor_body::tests::base_fields_defaults_and_captured_this_precede_the_compiled_body
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('constructor assertion');} 
            const log=[];
            class Base {
                field=(log.push('field'),3);
                constructor(options={}) {
                    log.push('body');this.options=options;
                    this.read=()=>this.field+options.value;
                }
            }
            globalThis.CompiledBase=Base;
            const a=new Base(),b=new Base();a.options.value=4;b.options.value=9;
            assert(a.options!==b.options && a.read()===7 && b.read()===12);
            assert(log.join(',')==='field,body,field,body');
            function Other(){}
            const c=Reflect.construct(Base,[{value:2}],Other);
            assert(Object.getPrototypeOf(c)===Other.prototype && c.read()===5);
        ; checkEval('passed', "passed");

;__ce.end(undefined);
