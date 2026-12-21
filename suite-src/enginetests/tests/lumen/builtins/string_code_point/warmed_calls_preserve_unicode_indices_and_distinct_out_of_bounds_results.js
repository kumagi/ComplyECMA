/*---
description: lumen builtins::string_code_point::tests::warmed_calls_preserve_unicode_indices_and_distinct_out_of_bounds_results
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x){if(!x)throw new Error('code point assertion');} function point(s,n){return s.codePointAt(n);} 
            const text='ASCII';for(let i=0;i<1000;i++)assert(point(text,0)===65);
            const cases=[['',0,undefined],['A',1,undefined],['A',-1,undefined],
                ['A',Infinity,undefined],['A',-Infinity,undefined],['AB',1.9,66],
                ['A',-0.5,65],['A',NaN,65],['A',undefined,65],['AB','1',66],
                ['é',0,233],['😀',0,128512],['😀',1,56832],['😀',2,undefined],
                ['\ud800A',0,55296],['\udc00',0,56320],['A',4294967296,undefined]];
            for(const c of cases)assert(Object.is(point(c[0],c[1]),c[2]));
            assert(Number.isNaN('A'.charCodeAt(1)) && point('A',1)===undefined);
            for(let i=0;i<1000;i++)assert(point(text,0)===65);
        ; checkEval('passed', "passed");

;__ce.end(undefined);
