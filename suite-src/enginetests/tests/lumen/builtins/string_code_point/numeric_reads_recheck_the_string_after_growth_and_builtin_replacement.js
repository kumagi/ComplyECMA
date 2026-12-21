/*---
description: lumen builtins::string_code_point::tests::numeric_reads_recheck_the_string_after_growth_and_builtin_replacement
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x){if(!x)throw new Error('code point assertion');} function point(s,n){return s.codePointAt(n);} 
            function unit(s,n){return s.charCodeAt(n);}
            let s='A';
            for(let i=0;i<300;i++){
                s+='B';
                assert(unit(s,i+1.75)===66 && point(s,-0.5)===65);
            }
            s+='🚀Z';
            assert(unit(s,301)===55357 && point(s,301)===128640);
            assert(unit(s,302)===56960 && point(s,303)===90);
            const original=String.prototype.charCodeAt;
            String.prototype.charCodeAt=String.prototype.codePointAt;
            assert(unit(s,301)===128640 && unit('A',1)===undefined);
            String.prototype.charCodeAt=function(n){return n+99;};
            assert(unit('ascii',2)===101);
            String.prototype.charCodeAt=original;
            assert(Number.isNaN(unit('ascii',4294967296)) && unit('a',NaN)===97);
        ; checkEval('passed', "passed");

;__ce.end(undefined);
