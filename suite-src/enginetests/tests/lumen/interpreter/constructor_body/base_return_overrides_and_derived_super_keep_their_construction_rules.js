/*---
description: lumen interpreter::constructor_body::tests::base_return_overrides_and_derived_super_keep_their_construction_rules
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('constructor assertion');} 
            class Base {
                x=1;
                constructor(mode) {
                    if(mode===1)return {x:4};
                    if(mode===2)return 5;
                    this.y=2;
                }
            }
            class Derived extends Base { z=3;constructor(mode){super(mode);this.w=4;} }
            globalThis.CompiledBase=Base;
            const a=new Base(1),b=new Base(2),c=new Derived(1),d=new Derived(2);
            assert(a.x===4 && !(a instanceof Base));assert(b.x===1 && b instanceof Base);
            assert(c.x===4 && c.z===3 && c.w===4);
            assert(d.x===1 && d.z===3 && d.w===4 && d instanceof Derived);
            class Bad extends Base {constructor(){return 5;}}
            let rejected=false;try{new Bad();}catch(e){rejected=e instanceof TypeError;}assert(rejected);
        ; checkEval('passed', "passed");

;__ce.end(undefined);
