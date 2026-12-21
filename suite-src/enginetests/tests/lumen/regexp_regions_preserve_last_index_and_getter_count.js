/*---
description: lumen regexp_regions_preserve_last_index_and_getter_count
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var re=/a/g, data=['aa','aa','aa'], reads=0;
        function loop(){for(let j=0;j<3;j++) re.exec(data[j]);}
        function literal(j){ /^aa$/.exec(data[j]); data[j].replace(/a/g,'b'); data[j].match(/aa$/); }
        for(let i=0;i<150;i++){loop();literal(0);}
        re.lastIndex=0;
        Object.defineProperty(data,1,{get(){reads++;return 'aa';}});
        loop();
        let index=re.lastIndex;
        literal(1);
        Object.defineProperty(globalThis,'subjects',{get(){reads++;return data;}});
        function observed(j){ /aa/.exec(subjects[j]); }
        for(let i=0;i<30;i++)observed(1);
        checkEval([index,reads,RegExp.lastMatch].join(','), "0,64,aa");
    

;__ce.end(undefined);
