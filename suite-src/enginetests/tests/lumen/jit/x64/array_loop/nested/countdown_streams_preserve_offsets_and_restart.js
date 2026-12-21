/*---
description: lumen jit::x64::array_loop::nested::countdown_streams_preserve_offsets_and_restart
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

    function addPairs(a,b,n,m){
        var i=0,j=1,k=0,x,y;
        while (k<m) {
            var left=n;
            while (--left>=0) {
                x=a[i]&255;
                y=a[i++]>>8;
                b[j++]=x+y;
            }
            ++k;
        }
        return [i,j,k,left,x,y,b.join()].join('/');
    }
    var a=[257,514,771,1028], b=[0,0,0,0,0];
;

      if(addPairs(a,b,2,2)!=="4/5/2/-1/4/4/0,2,4,6,8") throw 1;
      if(addPairs(b,b,2,2)!=="4/5/2/-1/0/0/0,0,0,0,0") throw 2;
;
checkEval((0, eval)("\n      if(addPairs(a,a,2,2)!==\"4/5/2/-1/2/0/257,2,2,2,2\") throw 3;\n    "), "undefined");

;__ce.end(undefined);
