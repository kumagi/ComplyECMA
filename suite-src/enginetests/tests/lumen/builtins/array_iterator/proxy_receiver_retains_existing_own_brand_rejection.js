/*---
description: lumen builtins::array_iterator::tests::proxy_receiver_retains_existing_own_brand_rejection
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('iterator state');} var expectedNativeStrict=false; var next=Object.getPrototypeOf([].values()).next; 
            var traps=0;var fake={__ai_target:[1],__ai_kind:0,__ai_index:0};
            var proxy=new Proxy(fake,{get:function(t,k){traps++;return t[k];}});
            var threw=false;try{next.call(proxy);}catch(e){threw=e.name==='TypeError';}
            assert(threw&&traps===0);
        ; 'passed'
;
function assert(v){if(!v)throw new Error('iterator state');} var expectedNativeStrict=true; var next=Object.getPrototypeOf([].values()).next; 
            var traps=0;var fake={__ai_target:[1],__ai_kind:0,__ai_index:0};
            var proxy=new Proxy(fake,{get:function(t,k){traps++;return t[k];}});
            var threw=false;try{next.call(proxy);}catch(e){threw=e.name==='TypeError';}
            assert(threw&&traps===0);
        ; checkEval('passed', "passed");
function assert(v){if(!v)throw new Error('iterator state');} var expectedNativeStrict=true; var next=Object.getPrototypeOf([].values()).next; 
            var traps=0;var fake={__ai_target:[1],__ai_kind:0,__ai_index:0};
            var proxy=new Proxy(fake,{get:function(t,k){traps++;return t[k];}});
            var threw=false;try{next.call(proxy);}catch(e){threw=e.name==='TypeError';}
            assert(threw&&traps===0);
        ; checkEval('passed', "passed");

;__ce.end(undefined);
