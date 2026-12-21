/*---
description: lumen jit::kernels::graph::tests::arithmetic_uses_both_branches_and_bails_on_inexact_results
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\n        var mode={encode:1};\n        function Cell(v){this.x=v}\n        function Transform(a,b,k,offset,mode){\n            this.source=a;this.target=b;this.factor=k;this.shift=offset;this.mode=mode\n        }\n        Transform.prototype.run=function(){\n            if(this.mode===mode.encode){\n                this.target.x=this.source.x*this.factor.x+this.shift.x\n            }else{\n                this.source.x=(this.target.x-this.shift.x)/this.factor.x\n            }\n        };\n        function compute(x,k,dir){\n            var a=new Cell(x),b=new Cell(x),t=new Transform(a,b,new Cell(k),new Cell(3),dir);\n            for(var i=0;i<2;i++)t.run();\n            return a.x+b.x\n        }\n        for(var warm=0;warm<150;warm++)compute(9,2,warm%2)\n    "), "30");

;__ce.end(undefined);
