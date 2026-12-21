/*---
description: lumen jit::x64::array_loop::nested::pipeline_initializes_fields_and_extends_output
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\n        function BufferRef(a) { this.buf=a }\n        function Encoder() {}\n        Encoder.prototype.start=function(x,r,n) {\n            var b=r.buf, i=n;\n            r.count=n;\n            while(--i>=0) b[i]=0;\n            var src=x.buf;\n            for(i=0;i<n;i++){\n                var k=0;\n                while(k<=i){ b[k]=b[k]+src[i]; ++k }\n            }\n            r.sum=b[0];\n        };\n        Encoder.prototype.finish=function(x,r,n) {\n            var a=x.buf, b=r.buf;\n            for(var i=0;i<n;i++){\n                var k=0;\n                while(k<=i){ b[i]=b[i]+a[k]; ++k }\n            }\n            b[n]=r.sum;\n        };\n        Encoder.prototype.encode=function(x,r,n) {\n            this.start(x,r,n);\n            this.finish(x,r,n);\n        };\n        var enc=new Encoder(), input=new BufferRef([2,3,5,7]), out=new BufferRef([]);\n        for(var t=0;t<300;++t) enc.encode(input,out,3);\n        enc.encode(input,out,4);\n        if(out.buf.join()!==\"19,20,22,24,17\") throw 1;\n        out=new BufferRef([]);\n        enc.encode(input,out,3);\n        if(out.buf.join()!==\"12,13,15,10\" || Object.keys(out).join()!==\"buf,count,sum\") throw 2;\n        var seen=0;\n        Object.defineProperty(BufferRef.prototype,\"count\",{set:function(v){seen+=v}});\n        enc.encode(input,new BufferRef([]),4);\n        if(seen!==4) throw 3;\n    "), "undefined");

;__ce.end(undefined);
