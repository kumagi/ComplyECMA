/*---
description: lumen forwarded_initializers_recheck_apply_prototype_and_descriptors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); }
function runChecks() { 
        function C() {this.initialize.apply(this,arguments);}
        function init(a,b) {this.a=a;this.b=b ? b : 3;}
        C.prototype.initialize=init;
        function make(a,b){return new C(a,b);}
        let obj={};
        for(let i=0;i<400;i++){
            let v=make(obj,i);
            assert(v.a===obj && v.b===(i||3));
        }
        let calls=0;
        init.apply=function(receiver,args){calls++;receiver.x=args[0];};
        assert(make(obj,1).x===obj && calls===1);
        delete init.apply;
        assert(make(obj,0).b===3);
        Object.defineProperty(C.prototype,'a',{set(v){calls++;this.x=v;},configurable:true});
        assert(make(obj,1).x===obj && calls===2);
        C.prototype={initialize:function(a){this.a=a+2;}};
        assert(make(12,4).a===14);
        Object.defineProperty(C.prototype,'initialize',{get(){calls++;throw 'stop';}});
        try{make(1,2);assert(false);}catch(e){assert(e==='stop' && calls===3);}
     } runChecks();
checkEval('passed', "passed");

;__ce.end(undefined);
