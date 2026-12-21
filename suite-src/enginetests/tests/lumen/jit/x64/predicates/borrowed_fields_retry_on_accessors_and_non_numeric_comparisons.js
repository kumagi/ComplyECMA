/*---
description: lumen jit::x64::predicates::borrowed_fields_retry_on_accessors_and_non_numeric_comparisons
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function check(x,o) {
            if (!o.link) return -1;
            if (x < o.link.n) return 1;
            if (x > o.link.n) return 2;
            if (x <= o.link.n && x >= o.link.n) return 3;
            return 4;
        }
        var a={link:{n:1,z:0},z:0}, b={z:0,link:{z:0,n:2}};
        var total=0;
        for(var i=0;i<500;i++) total+=check(1,i%2?a:b);
        var calls=0;
        Object.defineProperty(a.link,"n",{get:function(){calls++;return "5"}});
        var gt=check(6,a), lt=check("10",a), nan=check(NaN,b);
        b.link=null;
        checkEval([total,gt,lt,nan,calls,check(1,b)].join("/"), "1000/2/1/4/3/-1");
    

;__ce.end(undefined);
