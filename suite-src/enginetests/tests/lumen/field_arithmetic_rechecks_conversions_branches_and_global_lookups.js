/*---
description: lumen field_arithmetic_rechecks_conversions_branches_and_global_lookups
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var mask=3, bias=2;
        function flagged(o){
            return (o.flags&mask)!==0 || o.flags==bias;
        }
        function run(o,x){
            if(o.flags+bias > x) return o.flags*x-o.other;
            return ((o.flags>>>x)^mask)+(o.other|0);
        }
        var obj={flags:21,other:3},out=[],hits=0;
        for(var i=0;i<80;i++){flagged(obj);run(obj,0);}
        for(let f of [NaN, -0, 2**64+4096, 0, Infinity, '1', true, null,
                        {valueOf(){hits++;return 0;}}]){
            obj.flags=f;
            out.push(flagged(obj),run(obj,2),run(obj,NaN));
        }
        mask='2';
        Object.defineProperty(obj,'other',{get(){hits++;return -5;}});
        Object.defineProperty(obj,'flags',{get(){hits++;return 4;}});
        out.push(flagged(obj),run(obj,3),hits);
        checkEval(out.join('|'), "false|6|6|false|6|6|false|36893488147419110000|4102|false|6|6|false|Infinity|6|true|-1|5|true|-1|5|false|6|6|false|6|6|false|17|11");
    

;__ce.end(undefined);
