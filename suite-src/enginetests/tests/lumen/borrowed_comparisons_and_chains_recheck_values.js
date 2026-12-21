/*---
description: lumen borrowed_comparisons_and_chains_recheck_values
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function compare(x,y){
            var r=0;
            if(x===null) r|=1;
            if(x!=null) r|=2;
            if(x<y) r|=4;
            if(x>=y) r|=8;
            if(x==y) r|=16;
            if(x!==y) r|=32;
            if(x>0) r|=64;
            if(x<=2) r|=128;
            return r;
        }
        function test(o){
            if(o.child.link==null) return o.run();
            if(o.child.link!==null) return o.child.link.n;
        }
        let child={link:null},o={child,run(){return 9}},out=[];
        for(let n=0;n<200;n++) {compare(n,n+1); test(o)}
        for(let x of [NaN,-0,Infinity,null,undefined,1,"3",true,{valueOf(){return 2}}])
            for(let y of [NaN,1,2,null,"3"]) out.push(compare(x,y));
        child.link={n:5};
        out.push(test(o));
        child.link=null;
        o.run=function(){return 11};
        out.push(test(o));
        let calls=0;
        Object.defineProperty(child,"link",{get(){calls++; return null}});
        out.push(test(o),calls);
        checkEval(out.join('|'), "34|34|34|34|34|162|166|166|170|166|98|106|106|106|106|161|165|165|153|165|32|32|32|48|32|226|218|230|234|230|98|106|106|106|90|226|250|230|234|230|226|234|250|234|230|5|11|11|1");
    

;__ce.end(undefined);
