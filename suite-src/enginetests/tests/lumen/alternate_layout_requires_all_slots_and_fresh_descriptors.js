/*---
description: lumen alternate_layout_requires_all_slots_and_fresh_descriptors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function inc(o) { o.x=o.x+1; o.y=o.x+o.y; o.flag=o.y>9; }
        function run(o,n){for(let i=0;i<n;i++) inc(o)}
        function check(v){if(!v)throw Error("alternate")}
        let a={x:0,y:0,flag:false}, b={x:0,y:0,flag:false,z:11};
        run(a,400); run(b,400);
        check(a.x===400 && a.y===80200 && b.y===a.y && b.flag===true && b.z===11);
        let c={x:1,other:88,flag:false,y:3};
        run(c,30); check(c.y===498 && c.other===88 && c.x===31);
        let seen="";
        Object.defineProperty(b,"flag",{set(v){seen+=this.x+"/"+this.y+"/"+v}});
        inc(b); check(seen==="401/80601/true");
        Object.defineProperty(a,"y",{writable:false});
        run(a,2); check(a.x===402 && a.y===80200);
        let d=Object.create({y:7});d.x=2;d.flag=false;
        inc(d);check(d.y===10 && d.flag && Object.hasOwn(d,"y"));
        checkEval("passed", "passed");
        

;__ce.end(undefined);
