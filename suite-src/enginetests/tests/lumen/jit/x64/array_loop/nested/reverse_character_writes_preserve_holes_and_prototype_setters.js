/*---
description: lumen jit::x64::array_loop::nested::reverse_character_writes_preserve_holes_and_prototype_setters
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function write(a,s,n) {
            var i=s.length-1;
            while(i>=0 && n>0) a[--n]=s.charCodeAt(i--);
        }
        var a=[];
;

        write(a,"ABC",6);
        if(a.length!==6 || 0 in a || 2 in a || a.join()!==",,,65,66,67") throw 1;
        a[0]=1; a[2]=3; a[1]=2;
        if(a.join()!=="1,2,3,65,66,67") throw 2;
;
checkEval((0, eval)("\n        var seen=0,b=[];\n        Object.defineProperty(Array.prototype,\"4\",{set:function(v){seen=v}, configurable:true});\n        write(b,\"ABC\",6);\n        delete Array.prototype[4];\n        if(seen!==66 || 4 in b || b[3]!==65 || b[5]!==67) throw 3;\n    "), "undefined");

;__ce.end(undefined);
