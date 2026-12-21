/*---
description: lumen computed_calls_preserve_receiver_and_recheck_descriptors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function check(b) { if (!b) throw Error("dispatch"); }
        function call(a,k) { return a[k](3); }
        function first(x) { return this.n + x; }
        function second(x) { return this.n - x; }
        let a=[first,second]; a.n=10;
        for(let i=0;i<500;i++) check(call(a,i&1)===(i&1 ? 7 : 13));
        a[0]=second;
        check(call(a,-0)===7);
        let reads=0;
        Object.defineProperty(a,'0',{configurable:true,get(){reads++;return first}});
        check(call(a,0)===13 && reads===1);
        delete a[0];
        Object.setPrototypeOf(a,{0:second});
        check(call(a,0)===7);
        check(call(a,{toString(){reads++;return '1'}})===7 && reads===2);
        let thrown=false;
        try { call([1],0); } catch(e) { thrown=e instanceof TypeError; }
        check(thrown);
        function temporary(f) { return [f][0](); }
        function identity() { return this[0]; }
        for(let i=0;i<100;i++) check(temporary(identity)===identity);
        checkEval('passed', "passed");
        

;__ce.end(undefined);
