/*---
description: lumen jit::x64::numeric_expr::tests::integer_keys_preserve_receivers_and_property_lookup
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var log = "", arr = [11,,33], proto = [];
            Object.defineProperty(proto, 1, {get() {log+="p"; return this[0]+1}});
            Object.setPrototypeOf(arr,proto);
            arr[-1]=44;
            arr[4294967295]=55;
            arr[2147483648]=66;
            function signed(a,x) {return a[x|0]}
            function unsigned(x) {return arr[x>>>0]}
            function key(x) {log+="k"; return x}
            function read(a,x) {return a[key(x)>>1]}
            var values = [];
            for (var i=0;i<100;i++) {
                signed(arr,0); unsigned(2); read(arr,4);
            }
            log="";
            for (var n of [-1,0,1,2,2147483648,4294967295,NaN,Infinity,1e30]) {
                values.push(signed(arr,n),unsigned(n),read(arr,n));
            }
            values.push(read(new Uint8Array([3,7]),2), read("ok",2));
            values.push(signed(arr,{valueOf(){log+="v";return 1}}));
            checkEval(values.join(",")+log, "44,55,44,11,11,11,12,12,11,33,33,12,,66,,44,55,44,11,11,11,11,11,11,11,11,11,7,k,12kkppkkpkkkkkkkvp");
        

;__ce.end(undefined);
