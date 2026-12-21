/*---
description: lumen jit::kernels::graph::tests::indexed_loop_invalidates_across_calls_and_local_reassignment
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\n        function Jobs(){this.tasks=new Array()}\n        Jobs.prototype.count=function(){return this.tasks.length};\n        Jobs.prototype.read=function(i){return this.tasks[i]};\n        Jobs.prototype.replace=function(other){this.tasks=other.tasks};\n        function compute(mode){\n            var q=new Jobs(),other=new Jobs(),total=0;\n            q.tasks.push(1);q.tasks.push(2);\n            other.tasks.push(3);other.tasks.push(4);other.tasks.push(5);\n            for(var i=0;i<q.count();i++){\n                var task=q.read(i);\n                total=total+task;\n                if(mode==1)q.replace(other);\n                if(mode==2)q=other\n            }\n            return total\n        }\n        for(var warm=0;warm<150;warm++)compute(warm%3)\n    "), "10");

;__ce.end(undefined);
