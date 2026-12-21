/*---
description: lumen forwarded_methods_revalidate_both_receivers_and_the_live_callee
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function visit(x) {
            if (x.n<10) x.a();
            else if (x.n>=12) x.b();
            else x.calls+=5;
        }
        function run(x) { return visit(x); }
        function a(){ if (this.ready !== 1) this.calls++; }
        function b(){ if (this.ready === 0) this.calls+=2; }
        let proto = {a,b}, x = Object.create(proto);
        x.ready=1; x.n=0; x.calls=0;
        for (let i=0;i<5000;i++) {
            x.n=(i&1)*16;
            if (run(x)!==undefined) throw 1;
        }
        if(x.calls) throw 2;
        x.ready=0; run(x); x.n=3; run(x); x.n=NaN; run(x);
        if(x.calls!==8) throw 3;
        x.ready=1; x.n=0;
        proto.a=function(){this.calls+=11; return 42;};
        if(run(x)!==undefined || x.calls!==19) throw 4;
        x.a=a;
        Object.defineProperty(x,'ready',{get(){this.calls+=3;return 1;}});
        run(x);
        if(x.calls!==22) throw 5;
        Object.defineProperty(x,'a',{get(){this.calls++; throw 77;}});
        try { run(x); throw 6; } catch(e){ if(e!==77 || x.calls!==23) throw e; }
        checkEval('passed', "passed");
        

;__ce.end(undefined);
