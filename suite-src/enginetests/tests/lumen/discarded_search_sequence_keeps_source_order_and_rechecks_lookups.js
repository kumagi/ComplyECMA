/*---
description: lumen discarded_search_sequence_keeps_source_order_and_rechecks_lookups
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let a=['12','a23','xx','xy','zz'], b=['ab','ae','xe','dd','gg'];
        let r=/(\d)/g, s=/(x)/;
        function run(){
            var i;
            for(i=0;i<5;i++){
                a[i].replace(r,'');
                s.exec(b[i]);
                b[i].match(/(a)/g);
            }
            return [i,r.lastIndex,RegExp.lastMatch,RegExp.$1,RegExp.input];
        }
        let out=[];
        for(let i=0;i<15;i++) { r.lastIndex=4; out.push(run()); }
        a[4]='34';
        out.push(run());
        let effects=0;
        Object.defineProperty(b,3,{get(){ effects+=r.lastIndex+1; return 'a' }});
        out.push(run(),effects);
        r[Symbol.replace]=function(str){ effects+=str.length; };
        out.push(run(),effects);
        checkEval(out.join('|'), "5,0,x,x,xe|5,0,x,x,xe|5,0,x,x,xe|5,0,x,x,xe|5,0,x,x,xe|5,0,x,x,xe|5,0,x,x,xe|5,0,x,x,xe|5,0,x,x,xe|5,0,x,x,xe|5,0,x,x,xe|5,0,x,x,xe|5,0,x,x,xe|5,0,x,x,xe|5,0,x,x,xe|5,0,4,4,34|5,0,4,4,34|2|5,0,a,a,a|15");
    

;__ce.end(undefined);
