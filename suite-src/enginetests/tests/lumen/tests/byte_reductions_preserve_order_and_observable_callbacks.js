/*---
description: lumen tests::byte_reductions_preserve_order_and_observable_callbacks
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let bytes = new Uint8ClampedArray([90,1,2,3,99]).subarray(1,4);
        let add = (a,b) => a+b;
        let results = [bytes.reduce(add), bytes.reduceRight(add,-10),
            bytes.reduce(add,"x"), bytes.reduceRight(add,"x"),
            new Uint8Array([1,1]).reduce(add, 2**53) === 2**53,
            Object.is(new Uint8Array(0).reduce(add,-0),-0)];
        let calls = 0;
        results.push(bytes.reduce((a,b) => {calls++; bytes[1]=20; return a+b},0),calls);
        checkEval(results.join(), "6,-4,x123,x321,true,true,24,3");
    

;__ce.end(undefined);
