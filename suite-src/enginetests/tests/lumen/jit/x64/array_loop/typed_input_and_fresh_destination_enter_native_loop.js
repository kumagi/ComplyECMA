/*---
description: lumen jit::x64::array_loop::typed_input_and_fresh_destination_enter_native_loop
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function transform(a) {
            let b=[];
            for(let i=0;i<a.length;++i) b[i]=(a[i]^37)+3;
            return b;
        }
        let input=new Uint16Array(800);
        input[799]=66;
        let out=transform(input);
        checkEval(out.length + "," + out[0] + "," + out[799], "800,40,106");
    

;__ce.end(undefined);
