/*---
description: lumen shared_forwarder_rechecks_each_prototype_and_apply
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }
function runChecks() { 
        function factory(f) {
            function C(){this.initialize.apply(this,arguments)}
            C.prototype={initialize:f};
            return C;
        }
        function one(x){this.a=x}
        function two(x){this.b=x}
        let A=factory(one), B=factory(two);
        for(let i=0;i<100;i++) {
            assert(new A(i).a===i && new B(i).b===i);
        }
        A.prototype.initialize=two;
        B.prototype.initialize=one;
        assert(new A(42).b===42 && new B(7).a===7);
        two.apply=function(receiver,args){receiver.c=args[0]};
        assert(new A(9).c===9 && new B(7).a===7);
     } runChecks();
checkEval('passed', "passed");

;__ce.end(undefined);
