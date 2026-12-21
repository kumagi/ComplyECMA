/*---
description: lumen native_calls_and_fields_recheck_identity_shape_and_descriptors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function inc(x){return x+1;}
        function run(f,x){return f(x);}
        function root(o,x){return o.sqrt(x);}
        function store(o,x){'use strict'; o.x=x;return o.x;}
        function set(x){this.x=x;}
        const a={x:0,set}, b={y:0,x:0,set};
        for(let i=0;i<500;i++){
            run(inc,i);root(Math,i);store(i&1?a:b,i);a.set(i);
        }
        const out=[a.x,b.x,run(x=>x-1,5),root({sqrt:x=>x+10},4),
                   Object.is(root(Math,-0),-0),root(Math,-1)];
        let calls=0;
        out.push(root(Math,{valueOf(){calls++;return 9;}}),calls);
        const alias=Math.sqrt;
        alias.sqrt=alias;
        out.push(root(alias,16));
        let old={};
        out.push(store(a,old)===old,store(a,3),store(a,NaN),store(a,7));
        Object.defineProperty(a,"x",{set(v){calls+=v;},get(){return calls;}});
        out.push(store(a,10));
        a.set(20);
        out.push(calls);
        Object.defineProperty(b,"x",{writable:false});
        try{store(b,42);}catch(e){out.push(e.name);}
        out.push(b.x);
        const proxy=new Proxy({x:1},{set(t,k,v){calls++;t[k]=v+2;return true;}});
        out.push(store(proxy,8),calls);
        checkEval(out.join('|'), "499|498|4|14|true|NaN|3|1|4|true|3|NaN|7|11|31|TypeError|498|10|32");
    

;__ce.end(undefined);
