/*---
description: lumen jit::kernels::trace::tests::accessors_and_readonly_outputs_bail_before_effects
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\n var total=0;\n function make(){return function(){this.init.apply(this,arguments)}}\n var Pair=make();\n Pair.prototype.init=function(a,b){this.a=a;this.b=b};\n Pair.prototype.norm=function(){return Math.sqrt(this.a*this.a+this.b*this.b)};\n function compute(points,n){\n   total=0;\n   this.last=null;\n   for(var i=0;i<n;i++){\n     for(var j=0;j<points.length;j++){\n       var p=new Pair(points[j].x,points[j].y);\n       if(p.a>0)total=total+p.norm();\n     }\n   }\n   this.last=total;\n   return total/2;\n }\n var box={compute:compute},points=[{x:3,y:4}];\n for(var warm=0;warm<30;warm++)box.compute(points,2);\n "), "5");

;__ce.end(undefined);
