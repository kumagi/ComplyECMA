/*---
description: lumen jit::kernels::graph::tests::live_arguments_and_globals
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var config={step:3};
        function Point(x){this.x=x}
        Point.prototype.advance=function(){this.x=this.x+config.step};
        function compute(n){
            var p=new Point(n);
            for(var i=0;i<n;i++)p.advance();
            return p.x
        }
        for(var warm=0;warm<150;warm++)compute(5);
;
checkEval(config.step=8, "8");
Point.prototype.advance=function(){this.x=100}
;
checkEval(compute(7), "100");

;__ce.end(undefined);
