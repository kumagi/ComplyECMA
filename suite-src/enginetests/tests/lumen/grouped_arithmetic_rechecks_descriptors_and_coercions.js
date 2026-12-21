/*---
description: lumen grouped_arithmetic_rechecks_descriptors_and_coercions
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function check(ok) { if (!ok) throw Error("field group"); }
            function update(o, n) { 'use strict'; o.out = (o.x + o.y) * n; }
            function shift() { this.y = (this.x >>> this.y) + this.z; }
            const a = {x:4,y:2}, b = {x:8,y:2,z:1,out:0};
            for(let i=0;i<500;i++) {
                update(b,i); check(b.out===10*i);
                shift.call(b); check(b.y===3); b.y=2;
                update(a,i); check(a.out===6*i);
            }
            update(b,NaN); check(Number.isNaN(b.out));
            update(b,-0); check(Object.is(b.out,-0));
            let events="";
            b.y={valueOf(){ events+="c"; Object.defineProperty(b,'out',{
                configurable:true, set(v){events+="s"+v}
            });return 4}};
            update(b,3); check(events==="cs36");
            Object.defineProperty(b,'y',{get(){events+="g";return 5}});
            update(b,2); check(events==="cs36gs26");
            Object.defineProperty(a,'out',{writable:false});
            let threw=false; try {update(a,4)} catch(e) {threw=e instanceof TypeError}
            check(threw && a.out===2994);
            const p = new Proxy({x:1,y:2}, {
                get(o,k){events+=k;return o[k]},
                set(o,k,v){events+=k+v;return true}
            });
            update(p,3); check(events==="cs36gs26xyout9");
            checkEval("passed", "passed");
        

;__ce.end(undefined);
