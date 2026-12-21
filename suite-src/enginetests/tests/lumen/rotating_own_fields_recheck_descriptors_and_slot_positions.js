/*---
description: lumen rotating_own_fields_recheck_descriptors_and_slot_positions
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function step(o) { return o.p++; }
        function read(o) { return o.p * 2 + 1; }
        function code(o) { return o.text.charCodeAt(o.p); }
        const a={p:0,text:"abc"}, b={x:9,p:1,text:"def"};
        const c={text:"ghi",x:8,p:2}, d={x:7,y:6,text:"jkl",p:0};
        const rows=[a,b,c,d];
        let sum=0;
        for (let i=0;i<1200;i++) {
            const row=rows[i%4];
            sum+=code(row)+read(row)+step(row);
            row.p%=3;
        }
        let reads=0, writes=0, coercions=0;
        Object.defineProperty(a,"p",{get(){reads++;return 2},set(n){writes+=n}});
        Object.defineProperty(b,"p",{writable:false});
        c.p={valueOf(){coercions++;return 1}};
        delete d.p;
        Object.setPrototypeOf(d,{p:7});
        const result=[sum,code(a),read(a),step(a),step(b),b.p,step(c),c.p,step(d),d.p];
        function strict(o) { "use strict"; return ++o.p; }
        for(let j=0;j<200;j++) strict(rows[2+(j%2)]);
        try { strict(b); } catch(e) { result.push(e.name); }
        checkEval(result.concat([reads,writes,coercions,a.text,b.x,c.x,d.x,d.y]).join("/"), "127800/99/5/2/1/1/1/2/7/8/TypeError/3/3/1/abc/9/8/7/6");
        

;__ce.end(undefined);
