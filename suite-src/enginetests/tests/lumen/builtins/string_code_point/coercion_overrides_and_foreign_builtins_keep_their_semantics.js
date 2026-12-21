/*---
description: lumen builtins::string_code_point::tests::coercion_overrides_and_foreign_builtins_keep_their_semantics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x){if(!x)throw new Error('code point assertion');} function point(s,n){return s.codePointAt(n);} 
            const text='ABC';for(let i=0;i<1000;i++)assert(point(text,0)===65);
            const original=String.prototype.codePointAt;
            String.prototype.codePointAt=function(n){return n+900;};assert(point(text,2)===902);
            String.prototype.codePointAt=original;
            const log=[];
            const receiver={codePointAt:original,toString(){log.push('s');return '😀';}};
            const index={valueOf(){log.push('i');return 0;}};
            assert(point(receiver,index)===128512 && log.join('')==='si');
            let rejected=false;try{point(text,1n);}catch(e){rejected=e instanceof TypeError;}assert(rejected);
            const realm=$262.createRealm();
            String.prototype.codePointAt=realm.global.String.prototype.codePointAt;
            for(let i=0;i<1000;i++)assert(point(text,1)===66);
            rejected=false;try{point(text,1n);}catch(e){rejected=e instanceof realm.global.TypeError;}assert(rejected);
            String.prototype.codePointAt=original;assert(point(text,2)===67);
        ; checkEval('passed', "passed");

;__ce.end(undefined);
