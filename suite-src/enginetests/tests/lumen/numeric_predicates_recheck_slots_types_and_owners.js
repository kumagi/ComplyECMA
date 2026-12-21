/*---
description: lumen numeric_predicates_recheck_slots_types_and_owners
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function eq(o){return o.kind===7}
        function less(o,x){return o.kind < x}
        function ne(x,y){return x!==y}
        function scaled(x,y){return x+1>=y*2}
        function pair(a,b){return a.kind===b.kind}
        function loose(x){return x==10}
        let calls=0, rows=[];
        for(let i=0;i<32;i++) {
            const o={kind:i%8};
            o["extra"+i]=i;
            rows.push(o);
        }
        const getter={get kind(){calls++;return 7}};
        const proxy=new Proxy({kind:7},{get(t,k){calls++;return t[k]}});
        const vals=[...rows,getter,proxy,{kine:0,kind:7},Object.create({kind:7}),
            {kind:NaN},{kind:"7"},{kind:7n},{kind:null},{kind:true},{kind:-0},
            {kind:undefined},{kind:{valueOf(){calls++;return 7}}}];
        let sum=0;
        for(let i=0;i<1500;i++) {
            const a=vals[i%vals.length], b=vals[(i*13)%vals.length];
            sum=(sum*31+eq(a)+less(a,9)*2+ne(i%2,i%3)*4+scaled(i,6)*8+
                pair(a,b)*16+loose(i%11)*32+pair(a,a)*64)|0;
        }
        for(const x of [NaN,-0,10,Infinity,undefined,false,null,"10",10n]) {
            if(ne(x,x)!==(x!==x)||loose(x)!==(x==10))throw "bad comparison";
        }
        checkEval([sum,calls].join(), "459953624,442");
        

;__ce.end(undefined);
