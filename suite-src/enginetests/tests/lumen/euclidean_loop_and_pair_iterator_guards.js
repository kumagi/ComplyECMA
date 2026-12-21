/*---
description: lumen euclidean_loop_and_pair_iterator_guards
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const pairs=[[48n,18n],[87n,0n],[0n,3n],[13n,39n]];
        function fold() {
            let s=0n;
            for(let i=0;i<pairs.length;i++) {
                let [a,b]=pairs[i];
                while(b!==0n){let t=a%b; a=b; b=t;}
                s=s*5n+a;
            }
            return s;
        }
        function gcd(a,b) {
            let t=17n;
            while(b!==0n){t=a%b;a=b;b=t}
            return [a,b,t].join(':');
        }
        let out=[];
        for(let j=0;j<10;j++) out.push(fold());
        out.push(gcd(0n,0n),gcd(15n,0n),gcd(0n,99n),gcd(-12n,9n),
                 gcd((1n<<64n)-1n,17n),gcd(1n<<90n,5n));
        let log=[];
        pairs[3][Symbol.iterator]=function(){
            log.push('iterator');
            return {next(){return {value:7n,done:false}},
                    return(){log.push('close');return {}}};
        };
        out.push(fold(),log.join(','));
        pairs[3]=[18n,4n];
        Object.defineProperty(pairs[2],1,{get(){log.push('getter');return 8n}});
        out.push(fold(),log.join(','));
        pairs[3]=[1n,2];
        try {fold()} catch(e) {out.push(e.name)}
        checkEval(out.join('|'), "2953|2953|2953|2953|2953|2953|2953|2953|2953|2953|0:0:17|15:0:17|99:0:0|-3:0:0|17:0:0|1:0:0|2947|iterator,close|2967|iterator,close,getter|TypeError");
    

;__ce.end(undefined);
