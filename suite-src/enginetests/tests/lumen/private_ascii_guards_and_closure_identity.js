/*---
description: lumen private_ascii_guards_and_closure_identity
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function compute(n){
            var x='id'+n, a=0;
            function add(v){a+=v}
            if(n===100) x+='😀';
            for(var i=0;i<x.length;i++) add(x.charCodeAt(i));
            if(n===101) return add;
            return a
        }
        function run(n){return compute(n)}
        var out=[],calls=0;
        for(var i=0;i<100;i++) out.push(run(i));
        out.push(run(100),run(101)===run(101));
        String.prototype.charCodeAt=function(i){calls++;if(i===2)throw 'unit';return i};
        try{run(7)}catch(e){out.push(e)}
        out.push(calls);
        checkEval(out.join(','), "253,254,255,256,257,258,259,260,261,262,302,303,304,305,306,307,308,309,310,311,303,304,305,306,307,308,309,310,311,312,304,305,306,307,308,309,310,311,312,313,305,306,307,308,309,310,311,312,313,314,306,307,308,309,310,311,312,313,314,315,307,308,309,310,311,312,313,314,315,316,308,309,310,311,312,313,314,315,316,317,309,310,311,312,313,314,315,316,317,318,310,311,312,313,314,315,316,317,318,319,112539,false,unit,3");
    

;__ce.end(undefined);
