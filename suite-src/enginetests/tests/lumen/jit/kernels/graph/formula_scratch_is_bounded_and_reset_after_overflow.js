/*---
description: lumen jit::kernels::graph::tests::formula_scratch_is_bounded_and_reset_after_overflow
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\n        function Amount(n){this.n=n}\n        function Charge(sum,rate){this.sum=sum;this.rate=rate}\n        Charge.prototype.bill=function(){this.sum.n=this.sum.n+this.rate.n};\n        function Ledger(){this.lines=new Array()}\n        Ledger.prototype.billAll=function(){\n            for(var i=0;i<this.lines.length;i++){var row=this.lines[i];row.bill()}\n        };\n        function compute(n){\n            var sum=new Amount(0),rate=new Amount(1),book=new Ledger();\n            var charge=new Charge(sum,rate);\n            for(var i=0;i<n;i++)book.lines.push(charge);\n            book.billAll();\n            rate.n=2;\n            book.billAll();\n            return sum.n\n        }\n        for(var warm=0;warm<150;warm++)compute(8)\n    "), "24");

;__ce.end(undefined);
