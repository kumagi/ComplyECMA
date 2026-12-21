/*---
description: lumen interpreter::constructor_body::tests::a_hot_compiled_class_still_requires_new
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('constructor assertion');} 
            class Base {constructor(value){this.value=value;}}
            globalThis.CompiledBase=Base;
            for(let n=0;n<200;n++)assert(new Base(n).value===n);
            const bound=Base.bind(null,17);
            const calls=[()=>Base(1),()=>Base.call({},1),()=>Base.apply({},[1]),
                ()=>Reflect.apply(Base,{},[1]),()=>bound()];
            for(const call of calls){let rejected=false;try{call();}catch(e){rejected=e instanceof TypeError;}assert(rejected);}
            assert(new bound().value===17);
        ; checkEval('passed', "passed");

;__ce.end(undefined);
