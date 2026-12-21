/*---
description: lumen independent_remainders_preserve_order_and_tail
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function reduce(pairs) {
            let sum=1n;
            for(let i=0;i<pairs.length;i++) {
                let [a,b]=pairs[i];
                while(b!==0n){const r=a%b;a=b;b=r}
                sum=sum*3n+a;
            }
            return sum;
        }
        let pairs=[], out=[];
        for (let i=0n;i<13n;i++) {
            pairs.push([i*173n,(12n-i)*239n]);
            out.push(reduce(pairs));
        }
        pairs[2]=[1n<<63n,1n<<62n];
        out.push(reduce(pairs));
        checkEval(out.join('|'), "2871|8614|25844|77535|232609|697828|2093490|6280471|18841417|56524254|169572764|508718293|1526156955|272315447702120354382153");
    

;__ce.end(undefined);
