/*---
description: lumen integer_streams_keep_alias_order_and_unconverted_assignment_values
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function copy(a,b,n) {
            let last=0;
            for(let i=0;i<n;i++) last=(b[i]=a[i]*2+1);
            return last;
        }
        function update(a) {
            for(let i=0;i<a.length;i++) a[i]=a[i]*-3+0.5;
        }
        let values=new Float64Array(1024);
        for(let i=0;i<1024;i++) values[i]=[0.5,-1.75,NaN,Infinity,2**63+4096,-(2**70+2**20),2**94,4294967301][i&7];
        for (let T of [Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Uint8ClampedArray,Float32Array,Float64Array]) {
            let result=new T(1024), cell=new T(1);
            if(copy(values,result,1024)!==8589934603) throw 'assignment';
            update(result);
            for(let i=0;i<result.length;i++){
                cell[0]=values[i]*2+1;
                cell[0]=cell[0]*-3+0.5;
                if(!Object.is(result[i],cell[0]))throw 'conversion '+i;
            }
        }
        let buf=new ArrayBuffer(512), a=new Uint8Array(buf), b=new Uint8Array(buf,1);
        a[0]=1;
        copy(a,b,511);
        if(a[2]!==7 || a[510]!==255) throw 'overlap';
        let c=new Uint16Array(buf);
        copy(a,c,256);
        if(c[0]!==3 || c[1]!==1 || c[2]!==3) throw 'width';
        checkEval('passed', "passed");
        

;__ce.end(undefined);
