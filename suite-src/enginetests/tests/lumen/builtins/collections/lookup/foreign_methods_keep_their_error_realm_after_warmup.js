/*---
description: lumen builtins::collections::lookup::tests::foreign_methods_keep_their_error_realm_after_warmup
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); } function drive() { 
            const m=new Map([[1,2]]);
            function get(c,k){return c.get(k);}
            for(let i=0;i<1000;i++) assert(get(m,1)===2);
            const realm=$262.createRealm();
            m.get=realm.global.Map.prototype.get;
            for(let i=0;i<300;i++) assert(get(m,1)===2);
            let threw=false;
            try {get({get:m.get},1);}catch(e){threw=e instanceof realm.global.TypeError;}
            assert(threw);
            delete m.get; assert(get(m,1)===2);
         } drive(); checkEval('passed', "passed");

;__ce.end(undefined);
