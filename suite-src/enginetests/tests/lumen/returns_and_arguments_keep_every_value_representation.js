/*---
description: lumen returns_and_arguments_keep_every_value_representation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion failed'); }
             
        function identity(x) { return x; }
        function forward(x) { return identity(x); }
        const values=[undefined,null,true,false,-0,NaN,12.5,123456789012345678901n,
                      'hello 😀',Symbol('symbol'),{answer:42}];
        for(let i=0;i<300;i++) for(const v of values) assert(Object.is(forward(v),v));
        function fresh() { let x={answer:42}; return identity(x); }
        for(let i=0;i<300;i++) assert(fresh().answer===42);
    
checkEval('passed', "passed");

;__ce.end(undefined);
