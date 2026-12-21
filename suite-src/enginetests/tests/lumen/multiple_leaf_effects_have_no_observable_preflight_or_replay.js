/*---
description: lumen multiple_leaf_effects_have_no_observable_preflight_or_replay
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function check(b){if(!b)throw Error('multiple writes')}
        function update(o) {
            var tmp=(o.a+o.b)&65535;
            o.a=tmp;
            o.small=tmp<4;
            o.b=(o.a^o.b)>>>2;
            o.x=o.y=false;
        }
        function divide() {
            this.a=this.a/this.b;
            this.small=this.a!==this.a;
            this.b=this.a*2;
        }
        function call(o,n) { for(let i=0;i<n;i++)update(o); }
        let o={a:1,b:2,small:false,x:true,y:true,divide};
        let a=1,b=2;
        for(let i=0;i<1200;i++){
            a=(a+b)&65535; b=(a^b)>>>2;
            update(o);
            check(o.a===a && o.b===b && o.small===(a<4) && !o.x && !o.y);
        }
        for(let i=0;i<400;i++) {
            o.a=i; o.b=2; o.divide(); check(o.a===i/2 && o.b===i && !o.small);
        }
        o.a=o.b=0; o.divide(); check(o.small && isNaN(o.a) && isNaN(o.b));
        o.a=-0; o.b=1; o.divide(); check(Object.is(o.a,-0) && Object.is(o.b,-0));
        o.a=1; o.b=2; let effects="";
        Object.defineProperty(o,"y",{configurable:true,set(v){effects+="y"+this.a;this.a=7}});
        call(o,1); check(effects==="y3" && o.a===7 && o.b===0);
        Object.defineProperty(o,"b",{get(){effects+="b";return 3},set(v){effects+="s"+v}});
        update(o); check(effects==="y3bbs2y10");
        let p={a:2,b:3,small:false,x:true,y:true};
        Object.defineProperty(p,"b",{writable:false});
        update(p); check(p.a===5 && p.b===3 && !p.x && !p.y);
        let owner={}; p.x=owner; update(p); check(p.x===false && owner!==p.x);
        let q={a:8,b:5,small:false,x:true,y:true};
        Object.defineProperty(q,"y",{set(){throw Error("late")}});
        let threw=false;try{update(q)}catch(e){threw=e.message==="late"}
        check(threw && q.a===13 && q.b===2 && q.x===true);
        checkEval("passed", "passed");
        

;__ce.end(undefined);
