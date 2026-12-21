/*---
description: lumen discarded_split_rechecks_species
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const separator=/(-)/, list=['a-b','c-d'];
        function run(){
            for(var i=0;i<2;i++) list[i].split(separator);
            return RegExp.$1;
        }
        let out=[], calls=0;
        for(let k=0;k<10;k++) out.push(run());
        Object.defineProperty(RegExp,Symbol.species,{get(){calls++;return RegExp}});
        out.push(run(),calls);
        checkEval(out.join('|'), "-|-|-|-|-|-|-|-|-|-|-|2");
    

;__ce.end(undefined);
