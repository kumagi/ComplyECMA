/*---
description: lumen builtins::string_substring::tests::ascii_ranges_clamp_swap_and_truncate
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('substring');} function sub(s,a,b){return s.substring(a,b);} 
            for(var k=0;k<100;k++){
                assert(sub('abcdef',4,1)==='bcd');
                assert(sub('abcdef',-Infinity,Infinity)==='abcdef');
                assert(sub('abcdef',Infinity,2)==='cdef');
                assert(sub('abcdef',NaN,3)==='abc');
                assert(sub('abcdef',-0,2)==='ab');
                assert(sub('abcdef',-2,2.9)==='ab');
                assert(sub('abcdef',2.9,undefined)==='cdef');
                assert(sub('abcdef',3,NaN)==='abc');
                assert(sub('abcdef',4,4)==='');assert(sub('',0,99)==='');
                assert(sub('abcdef',undefined,undefined)==='abcdef');
            }
            var long='abcdefghijklmnopqrstuvwxyz'.repeat(8);
            checkEval(assert(sub(long,26,52)==='abcdefghijklmnopqrstuvwxyz'), "undefined");
        

;__ce.end(undefined);
