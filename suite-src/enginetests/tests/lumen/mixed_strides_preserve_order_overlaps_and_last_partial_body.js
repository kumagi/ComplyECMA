/*---
description: lumen mixed_strides_preserve_order_overlaps_and_last_partial_body
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function check(b) {if(!b)throw Error("stride")}
        function copy(a,b,n) {
            var i=0,j=-0;
            while(i<n) {
                b[i++]=a[j++]+1;
                b[i++]=a[j++]+2;
                i++;
            }
            return i*1000+j;
        }
        function reference(a,b,n) {
            let i=0,j=0;
            while(i<n) {
                b[i]=a[j]+1;
                b[i+1]=a[j+1]+2;
                i+=3;j+=2;
            }
            return i*1000+j;
        }
        for(let n of [1,2,3,4,59,60,61,120,122,124]) {
            let a=new Uint8Array(123),b=new Uint8Array(123);
            a.fill(255);b.fill(255);
            check(copy(a,a.subarray(1),n)===reference(b,b.subarray(1),n));
            check(a.join()===b.join());
        }
        function split(a,b,n) {
            var i=0,j=0;
            while (i<=n) {
                b[++j]=a[i++];
                b[++j]=a[i++];
            }
            return i+j;
        }
        let a=[5,6,7,8], b=[0,0,0,0,0];
        check(split(a,b,2)===8 && b.join()==="0,5,6,7,8");
        let seen="";
        Object.defineProperty(a,"3",{get(){seen+=b[3];return 13}});
        b.fill(0);check(split(a,b,2)===8 && b[4]===13 && seen==="7");
        let sparse=[];check(copy(a,sparse,2)===3002);
        check(sparse.length===2 && !(2 in sparse));
        checkEval("passed", "passed");
        

;__ce.end(undefined);
