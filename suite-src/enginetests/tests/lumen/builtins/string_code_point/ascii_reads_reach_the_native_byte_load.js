/*---
description: lumen builtins::string_code_point::tests::ascii_reads_reach_the_native_byte_load
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x){if(!x)throw new Error('code point assertion');} function point(s,n){return s.codePointAt(n);} 
            const text='ASCII text';
            for(let i=0;i<1000;i++)assert(point(text,i%text.length)===text.charCodeAt(i%text.length));
        ; checkEval('passed', "passed");

;__ce.end(undefined);
