/*---
description: lumen scalar_blocks_recover_locals_and_stop_at_observable_effects
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function check(ok) { if(!ok) throw Error("blocks"); }
        function batch(k) {
            let v=this.a >>> this.shift;
            this.b+=v;
            this.a+=this.b;
            this.c+=v;
            if(k) this.log();
            return v;
        }
        function accumulate(x) {
            this.b+=x;
            this.c+=x;
            this.a=this.b+this.c;
            return this.a;
        }
        let events="";
        let o={a:4,b:0,c:1,shift:1,batch,accumulate,log(){events+=this.a}};
        for(let i=0;i<400;i++){
            o.a=4;o.b=0;o.c=1;
            check(o.batch(false)===2 && o.a===6 && o.b===2 && o.c===3);
            check(o.accumulate(4)===13 && o.b===6 && o.c===7);
        }
        o.a=4;o.b=0;o.c=1;
        Object.defineProperty(o,"c",{get(){events+="g"+this.a;return 1},set(v){events+="s"+v;this.a++}});
        check(o.batch(true)===2 && events==="g6s37" && o.b===2);
        let input={valueOf(){events+="v";return 1}};
        check(o.accumulate(input)===4 && events==="g6s37vg7vs2g8");
        let other={a:2,b:"!",c:1,shift:0,batch};
        check(other.batch(false)===2 && other.a==="2!2" && other.b==="!2" && other.c===3);
        checkEval("passed", "passed");
        

;__ce.end(undefined);
