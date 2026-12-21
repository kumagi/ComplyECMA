/*---
description: lumen decimal_integer_parsing_keeps_exponents_signed_zero_and_coercion_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let calls=[];
            function check(n,r) {
                if (!Object.is(parseInt(n,r),parseInt(String(n),r))) throw Error(n);
            }
            for (let r of [undefined,0,10,10.5,2,16,36,4294967306,Infinity]) {
                for (let x of [0,-0,-0.5,0.5,-20.999,1e-7,-1e-7,1e-6,-1e-6,
                               1e-5,2**32,2**53-1,2**53,1e20,1e21,NaN,-Infinity]) check(x,r);
            }
            let radix={valueOf(){calls.push("radix");return 10}};
            parseInt({toString(){calls.push("input");return "101"}},radix);
            parseInt(11,radix);
            try {parseInt(2,{valueOf(){calls.push("throw");throw Error()}})}catch(e){}
            checkEval([Object.is(parseInt(-0),0),Object.is(parseInt(-0.5),-0),
             parseInt(-1e-7),parseInt("0xA"),calls.join("/")].join(","), "true,true,-1,10,input/radix/radix/throw");
        

;__ce.end(undefined);
