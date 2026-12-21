/*---
description: lumen polynomial_remainders_and_quotient_sums
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function iterate(x,k,b,d,q,n) {
            let sum=3n;
            let i=1;
            for(;i<=n;i++) {
                x=(x*k+b)%d;
                sum+=x/q;
            }
            return [i,x,sum].join(':');
        }
        function quadratic(x,d) {
            for(let i=0;i<23;i++) x=((x+2n)*(x-3n)+x)%d;
            return x;
        }
        const results=[];
        for (const d of [1n,-2n,3n,7n,16n,999983n,2147483647n,4294967291n,2n**70n]) {
            for (const k of [-31n,1n,27n]) {
                results.push(iterate(-d,k,-19n,d,-7n,31),iterate(9n,k,1n,d,4n,0));
            }
            results.push(quadratic(13n,d));
        }
        let calls=0;
        results.push(iterate(4n,{valueOf(){calls++;return 5n}},2n,11n,2n,6),calls);
        for(const [d,q] of [[0n,1n],[1n,0n],[9,3n]]) {
            try {iterate(9n,3n,5n,d,q,2)} catch(e) {results.push(e.name)}
        }
        checkEval(results.join('|'), "32:0:3|1:9:3|32:0:3|1:9:3|32:0:3|1:9:3|0|32:-1:3|1:9:3|32:-1:3|1:9:3|32:-1:3|1:9:3|-1|32:-1:3|1:9:3|32:-1:3|1:9:3|32:-1:3|1:9:3|-2|32:-5:3|1:9:3|32:-1:3|1:9:3|32:-5:3|1:9:3|-2|32:-13:3|1:9:3|32:-13:25|1:9:3|32:-7:27|1:9:3|3|32:592503:78718|1:9:3|32:-589:1336|1:9:3|32:-78492:1929181|1:9:3|539689|32:1876004736:-441778280|1:9:3|32:-589:1336|1:9:3|32:-1141971646:4334587690|1:9:3|1988138630|32:3226330936:-427327190|1:9:3|32:-589:1336|1:9:3|32:-1581170420:6252243177|1:9:3|1910794401|32:1012715434834995141139:-235021552021420771587|1:9:3|32:-589:1336|1:9:3|32:-366767457451851023191:1423118424849306388167|1:9:3|898736217537954971651|7:0:9|6|RangeError|RangeError|TypeError");
    

;__ce.end(undefined);
