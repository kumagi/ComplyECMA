/*---
description: lumen builtins::string_substring::tests::utf16_surrogate_halves_and_lone_surrogates_remain_exact
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('substring');} function sub(s,a,b){return s.substring(a,b);} 
            var s='A\uD83D\uDE00B\uD800C\uDC00';
            assert(sub(s,1,2)==='\uD83D');assert(sub(s,2,3)==='\uDE00');
            assert(sub(s,1,3)==='\uD83D\uDE00');assert(sub(s,3,1)==='\uD83D\uDE00');
            assert(sub(s,4,5)==='\uD800');assert(sub(s,6,7)==='\uDC00');
            checkEval(assert(sub('é中',1,2)==='中'), "undefined");
        

;__ce.end(undefined);
