/*---
description: lumen constant_remainders_preserve_signed_zero_and_side_exits
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function trace(x,n) {
            let a=0,b=0,c=0,d=0,e=0;
            for(let i=0;i<n;i++) {
                a+=x%3; b+=x%65536; c+=x%2147483647;
                d+=x%1; e+=x%65537;
                x=(x+7919)&2147483647;
            }
            return [a,b,c,d,e].join("/");
        }
        function constant(x) {
            let v=0;
            for(let i=0;i<90;i++) v=x%127;
            return 1/v;
        }
        function dynamic(x,y) {
            let v=0;
            for(let i=0;i<90;i++) v=x%y;
            return 1/v;
        }
        let values=[];
        for(let x of [0,-0,1,126,127,128,255,65535,65537,2147483646,2147483647,
                      -127,0.75,2147483648,NaN,Infinity,-Infinity]) {
            values.push(trace(x,71),constant(x),dynamic(x,127),dynamic(x,0));
        }
        checkEval(values.join(","), "71/2246139/19678715/0/2245873,Infinity,Infinity,NaN,71/2246139/19678715/0/2245873,-Infinity,-Infinity,NaN,70/2246210/19678786/0/2245944,1,1,NaN,71/2255085/19687661/0/2254819,0.007936507936507936,0.007936507936507936,NaN,70/2255156/19687732/0/2254890,Infinity,Infinity,NaN,72/2255227/19687803/0/2254961,1,1,NaN,71/2264244/19696820/0/2263978,1,1,NaN,71/2311604/24331700/0/2311268,0.3333333333333333,0.3333333333333333,NaN,72/2246210/24331842/0/2245873,0.2,0.2,NaN,69/2311533/2167162221/0/2278500,0.16666666666666666,0.16666666666666666,NaN,71/2311604/19678645/0/2278571,0.14285714285714285,0.14285714285714285,NaN,69/2237122/19669698/0/2236856,-Infinity,-Infinity,NaN,71.75/2246139.75/19678715.75/0.75/2245873.75,1.3333333333333333,1.3333333333333333,NaN,73/2246139/19678716/0/2278642,0.125,0.125,NaN,NaN/NaN/NaN/NaN/NaN,NaN,NaN,NaN,NaN/NaN/NaN/NaN/NaN,NaN,NaN,NaN,NaN/NaN/NaN/NaN/NaN,NaN,NaN,NaN");
    

;__ce.end(undefined);
