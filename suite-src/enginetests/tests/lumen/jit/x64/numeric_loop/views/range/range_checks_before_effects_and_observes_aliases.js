/*---
description: lumen jit::x64::numeric_loop::views::range::tests::range_checks_before_effects_and_observes_aliases
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var src=new Int16Array(48), dest=src.subarray(1), size=94;
            function step(i){
                for(;i<size/2;i++)dest[i]=(src[i]^i)+32768;
                return i;
            }
            function offset(i){
                for(;i+1<size;i++)dest[i]=src[i]-1;
                return i;
            }
            var log=[];
            for(var i=0;i<400;++i) {
                src[0]=i;
                step(0);
                offset(0);
            }
            for(var start of [-1,0,0.5,46,48]){
                for(size of [4,94,95,100,NaN]){
                    src[0]=17;
                    log.push(step(start),src[2],src[46],src[47],offset(start));
                }
            }
            src=new Uint32Array([4294967295,2,3,4]);
            size=8;
            dest=new Uint8ClampedArray(4);
            log.push(step(0),dest.join());
            dest=new Proxy({}, {set(t,k,v){log.push(k,v);if(k==="2")throw 17;return true;}});
            try{step(0);}catch(e){log.push(e);}
            checkEval(log.join('|'), "2|16|353|352|3|47|16|16|-32706|93|48|16|16|-32706|94|50|16|16|-32706|99|-1|15|-29|-30|-1|2|16|-29|-30|3|47|16|16|-32706|93|48|16|16|-32706|94|50|16|16|-32706|99|0|15|-29|-30|0|2.5|15|-29|-30|3.5|47.5|15|-29|-30|93.5|47.5|15|-29|-30|94.5|50.5|15|-29|-30|99.5|0.5|15|-29|-30|0.5|46|15|-29|-30|46|47|15|-29|32717|93|48|15|-29|32717|94|50|15|-29|32717|99|46|15|-29|-30|46|48|15|-29|-30|48|48|15|-29|-30|93|48|15|-29|-30|94|50|15|-29|-30|99|48|15|-29|-30|48|4|255,255,255,255|0|32767|1|32771|2|32769|17");
        

;__ce.end(undefined);
