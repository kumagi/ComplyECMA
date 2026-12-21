/*---
description: lumen borrowed_updates_branch_on_the_correct_value_and_retry_before_writes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function check(ok) { if (!ok) throw Error("update"); }
            function inc(o) { if(o.x++ === 0) return "zero"; return "other"; }
            function dec() { if(--this.x <= 0) return "low"; return "high"; }
            function before(o) { return o.x--; }
            function after(o) { return ++o.x; }
            function discard(o) { 'use strict'; o.x++; }
            const obj={x:0,dec};
            for(let i=0;i<900;i++) {
                check(inc(obj)==="zero" && obj.x===1 && obj.dec()==="low" && obj.x===0);
                obj.x=-0; check(Object.is(before(obj),-0) && after(obj)===0);
                discard(obj); check(obj.x===1); obj.x=0;
            }
            obj.x=Infinity; check(obj.dec()==="high" && obj.x===Infinity);
            obj.x=NaN; check(inc(obj)==="other" && Number.isNaN(obj.x));
            obj.x=3n; check(after(obj)===4n && before(obj)===4n && obj.x===3n);
            let events="";
            Object.defineProperty(obj,"x",{get(){events+="g"; return {valueOf(){events+="v";return 0}}},
                                           set(v){events+="s"+v},configurable:true});
            check(inc(obj)==="zero" && events==="gvs1");
            Object.defineProperty(obj,"x",{value:2,writable:false});
            let threw=false; try{ discard(obj) }catch(e){threw=e instanceof TypeError}
            check(threw && obj.x===2);
            checkEval("passed", "passed");
        

;__ce.end(undefined);
