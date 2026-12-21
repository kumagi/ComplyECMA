/*---
description: lumen optimized_constructor_keeps_prototype_return_and_target_guards
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }
function runChecks() { 
        let replacement={replacement:true};
        function Base(v) { this.value=v; }
        function C(v) { Base.call(this,v); if(v<0) return replacement; }
        for(let i=0;i<500;i++) assert(new C(i).value===i);
        const proto={}; C.prototype=proto;
        let result=new C(4);
        assert(result.value===4 && Object.getPrototypeOf(result)===proto);
        assert(new C(-1)===replacement);
        Base=function(v) { this.value=v+2; };
        assert(new C(4).value===6);
        Base.call=function(receiver,v) { receiver.value=v+3; };
        assert(new C(4).value===7);
        delete Base.call;
        let seen=0;
        Object.defineProperty(proto,'value',{set(v) { seen=v; },configurable:true});
        result=new C(4);
        assert(seen===6 && !Object.hasOwn(result,'value'));
     } runChecks();
checkEval('passed', "passed");

;__ce.end(undefined);
