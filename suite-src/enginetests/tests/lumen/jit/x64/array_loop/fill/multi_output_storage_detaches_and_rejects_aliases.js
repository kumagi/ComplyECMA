/*---
description: lumen jit::x64::array_loop::fill::multi_output_storage_detaches_and_rejects_aliases
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function build(a,b,n,start) {
            for(var j=start;j<n;j++){
                a[j]=j*0.5;
                b[j]=j+3;
            }
        }
        function read(a,k,n) {
            var s=0;
            for(var i=0;i<n;i++) s+=a[k*i];
            return s;
        }
        var a=new Array(100),b=new Array(100);
        a[0]=6;b[0]=7;
;
build(a,b,100,1);
;
checkEval((0, eval)("\n        if(read(a,2,50)!==1231 || read(b,3,2)!==13)throw 1;\n        if(a===b || a.length!==100 || a[1]!==.5)throw 2;\n        var desc=Object.getOwnPropertyDescriptor(b,\"10\");\n        if(!desc.writable || !desc.enumerable || !desc.configurable || desc.value!==13)throw 3;\n        Object.defineProperty(a,\"2\",{get(){return -9}});\n        if(read(a,2,2)!==-3 || read(b,2,2)!==12)throw 4;\n        b.pop();b.push(123);b.length=10;\n        if(b[99]!==undefined || a[99]!==49.5)throw 5;\n        var both=new Array(80);\n        build(both,both,80,0);\n        if(both[42]!==45)throw 6;\n        a=new Array(80);b=new Array(80);\n        build(a,b,80,-0);\n        if(!Object.is(a[0],-0))throw 7;\n        a=new Array(80);b=new Array(80);\n        Object.preventExtensions(b);\n        build(a,b,80,0);\n        if(a[15]!==7.5 || 15 in b)throw 8;\n    "), "undefined");

;__ce.end(undefined);
