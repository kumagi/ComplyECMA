/*---
description: lumen compound_add_uses_saved_operand_and_checks_the_live_descriptor
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function add(o, rhs) { 'use strict'; o.x += rhs(o); }
        function one() { return 1; }
        const o={x:0}, out=[];
        for(let i=0;i<500;i++) add(o,one);
        let calls=0;
        add(o, t=>{calls++; t.x=90; return 2;});
        out.push(o.x,calls);
        add(o, t=>{t.x=t;return -1;});
        out.push(o.x);
        add(o, t=>{t.x={};return 2;});
        out.push(o.x);
        add(o, t=>{delete t.x;return 1;});
        out.push(o.x);
        add(o, t=>{
            Object.defineProperty(t,'x',{set(v){out.push(v);},configurable:true});
            return 4;
        });
        const u={x:-0};
        add(u,()=>-0);
        out.push(Object.is(u.x,-0));
        u.x=Infinity;
        add(u,()=>-Infinity);
        out.push(Number.isNaN(u.x));
        u.x=5;
        add(u,()=>({valueOf(){calls++;return 3;}}));
        out.push(u.x,calls);
        add(u,()=>'a');
        add(u,()=>'b');
        out.push(u.x);
        u.x=1n;add(u,()=>2n);
        try{add(u,one);}catch(e){out.push(e.name,u.x);}
        u.x=3;
        try{add(u,t=>{Object.freeze(t);return 2;});}catch(e){out.push(e.name,u.x);}
        checkEval(out.join('|'), "502|1|501|503|504|508|true|true|8|2|8ab|TypeError|3|TypeError|3");
    

;__ce.end(undefined);
