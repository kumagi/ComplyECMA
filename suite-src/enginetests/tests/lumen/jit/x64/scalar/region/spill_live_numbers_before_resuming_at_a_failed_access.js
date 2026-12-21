/*---
description: lumen jit::x64::scalar::region::tests::spill_live_numbers_before_resuming_at_a_failed_access
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var p=new Int32Array(64), q=new Float64Array(64), r=new Uint8Array(64);
            function choose(x) { if (x < 2) return 1-x; return x*2; }
            function step(n,offset,w) {
                var a=2,b=13,c=7,d=w,e=-23,h=22,g=-2,i=0;
                while (true) {
                    a=(a+p[i])|0;
                    b=(b+a)|0;
                    c=(c+b)|0;
                    d=(d+c)|0;
                    e=(e+d)|0;
                    g=(g+h)|0;
                    p[i]=(g+e+b)|0;
                    if (choose(c)<choose(g)) {
                        h=(h+b)|0;
                        a=(a-h)|0;
                        q[i]=d+g;
                    } else {
                        b=(b-c)|0;
                        e=(e-b)|0;
                        q[i]=b-a;
                    }
                    r[i]=(h+e)|0;
                    d=(d+r[i]+q[i+offset])|0;
                    i=(i+1)|0;
                    if (i>=n) break;
                }
                return [a,b,c,d,e,h,g,i].join(',');
            }
            for (var k=0;k<600;++k) step(50,0,k);
            var log="", result=[step(50,28,33),step(64,0,91)];
            var key={valueOf(){log+="k";return 0;}};
            result.push(step(5,key,99),log);
            checkEval(result.join('|'), "-690356323,-2051778364,-1959688252,0,721781971,22,1098,50|-1205221809,-1552427231,1807599026,1022534684,969896765,22,1406,64|919355934,417173386,190500766,-1733201599,1401041962,22,108,5|kkkkk");
        

;__ce.end(undefined);
