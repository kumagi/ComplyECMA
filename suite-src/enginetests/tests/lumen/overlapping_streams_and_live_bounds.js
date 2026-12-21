/*---
description: lumen overlapping_streams_and_live_bounds
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let n = 200, a = [];
        for (let i=0; i<256; i++) a.push(i);
        function blend(x,y) {
            let i=0, k=0, s=0;
            for (; i<n; i++) {
                s = y[++k]*0.5 + x[i]*0.25;
                x[i+1] = s;
            }
            return [i,k,s,x[5],x[100]].join(',');
        }
        function sum(x) {
            let total=0;
            for(let i=0;i<x.length;i++) total+=x[i];
            return total;
        }
        let first=blend(a,a);
        n=125;
        checkEval([first, blend(a,a), sum(a), Object.getOwnPropertyDescriptor(a,"100").value].join('/'), "200,200,133.11111111111111,3.111328125,66.44444444444444/125,125,55.25925925925926,1.9267578125,44.148148148148145/24136.444444444445/44.148148148148145");
    

;__ce.end(undefined);
