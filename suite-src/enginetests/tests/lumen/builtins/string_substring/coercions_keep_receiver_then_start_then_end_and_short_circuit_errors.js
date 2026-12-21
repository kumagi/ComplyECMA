/*---
description: lumen builtins::string_substring::tests::coercions_keep_receiver_then_start_then_end_and_short_circuit_errors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('substring');} function sub(s,a,b){return s.substring(a,b);} 
            var events='',source='abcdef';
            var receiver={toString(){events+='S';return source;}};
            var start={valueOf(){events+='A';source='changed';$262.gc();return 4;}};
            var end={valueOf(){events+='B';return 1;}};
            assert(String.prototype.substring.call(receiver,start,end)==='bcd');
            assert(events==='SAB');
            events='';var marker={};var caught=false;
            try{String.prototype.substring.call(receiver,{valueOf(){events+='A';throw marker;}},end);}
            catch(e){caught=e===marker;}
            assert(caught&&events==='SA');
            events='';caught=false;
            try{String.prototype.substring.call(null,start,end);}catch(e){caught=e instanceof TypeError;}
            assert(caught&&events==='');
            caught=false;try{sub('abc',Symbol(),2);}catch(e){caught=e instanceof TypeError;}checkEval(assert(caught), "undefined");
        

;__ce.end(undefined);
