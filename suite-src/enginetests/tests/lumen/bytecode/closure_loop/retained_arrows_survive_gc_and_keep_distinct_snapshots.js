/*---
description: lumen bytecode::closure_loop::tests::retained_arrows_survive_gc_and_keep_distinct_snapshots
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const src=Array.from({length:47},(_,i)=>i-15);
        const saved=[];
        let make=function(v){return p=>v*(p+3);};
        function fold(y){
            for(let i=0;i<13;i++)saved[i]=make(src[i]-y);
            let n=7;
            for(let k=0;k<51;k++)n+=saved[k%13](k);
            return n;
        }
        function repeat(x){let a;for(let n=0;n<80;++n)a=fold(x);return a;}
        repeat(12)
;

        let f=saved[3], old=saved.slice();
        const a=[f===saved[3],f!==saved[4],f.name,f.length,f(10),old[3]===f];
        f.extra=11;
        src[3]=33;
        a.push(repeat(17),saved[3]!==f,saved[3].extra,f(10),saved[3](10));
        let writes=0;
        Object.defineProperty(saved,1,{configurable:true,get(){return f;},set(){writes++;}});
        a.push(repeat(4),writes);
        make=v=>p=>v+p+5;
        a.push(repeat(-9),writes);
        checkEval(a.join("|"), "true|true||1|-312|true|-32127|true||-312|208|-14127|80|-627|160");
    

;__ce.end(undefined);
