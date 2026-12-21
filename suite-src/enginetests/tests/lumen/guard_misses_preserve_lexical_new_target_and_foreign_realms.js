/*---
description: lumen guard_misses_preserve_lexical_new_target_and_foreign_realms
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }
function runChecks() { 
        function invoke(f,r,v) { return f.call(r,v); }
        function ordinary(v) { return v+1; }
        for(let i=0;i<500;i++) assert(invoke(ordinary,null,2)===3);
        function C() {
            const arrow=()=>new.target;
            assert(invoke(arrow,null,0)===C);
        }
        new C();
        const realm=$262.createRealm();
        realm.evalScript('function foreign() { return this; }');
        assert(invoke(realm.global.foreign,undefined,0)===realm.global);
        assert(invoke(ordinary,null,2)===3);
     } runChecks();
checkEval('passed', "passed");

;__ce.end(undefined);
