/*---
description: lumen main
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\n    function mix(a,b) { return (a*17 ^ b) | 0 }\n    function scan(a) {\n        var h=0;\n        for(var i=0; i<a.length; i++) h=mix(h,a[i]);\n        return h;\n    }\n    function make(){return [1,2,3]}\n    function batch(n) {\n        var a=make(), b=make(), alias=a, total=0;\n        function add(i){ alias[i]=n+i; total+=alias[i]; }\n        for(var i=0;i<3;i++) add(i);\n        a.push(n);\n        if(a===b || alias!==a) throw 17;\n        return total+scan(b)+scan(alias)\n    }\n    function run(n) {\n        var x=0;\n        for(var i=0;i<100;i++) x+=batch(n+i);\n        return x;\n    }\n    var first=run(1);\n"), "undefined");

;__ce.end(undefined);
