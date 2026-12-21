/*---
description: lumen jit::kernels::trace::tests::array_fill_falls_back_for_partial_or_nonextensible_destinations
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\n        var op={scale:2, at:function(x,y){return (x-y)*this.scale}};\n        var fill,resize;\n        (function(){\n          var width=3;\n          resize=function(n){width=n};\n          fill=function(out,f,offset){\n            var k=0;\n            for(var y=0;y<2;y++){\n              for(var x=0;x<width;x++){\n                out[k++]=f.at(x,y)+offset;\n              }\n            }\n            return out;\n          };\n        })();\n        for(var j=0;j<50;j++)fill(new Array(6),op,j);\n    "), "49,51,53,47,49,51");

;__ce.end(undefined);
