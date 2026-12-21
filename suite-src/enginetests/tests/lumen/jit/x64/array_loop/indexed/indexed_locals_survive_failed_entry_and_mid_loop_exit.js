/*---
description: lumen jit::x64::array_loop::indexed::indexed_locals_survive_failed_entry_and_mid_loop_exit
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function gather(a,m,n,x) {
            var sum=0;
            for(var i=0;i<n;i++){
                x++;
                if (x>2) sum+=x;
                sum+=a[m[i]]|0;
            }
            return [x,sum,i].join('/');
        }
        var a=[],m=[];
        for(var j=0;j<20;j++){a.push(j);m.push(j);}
        m[9]=45;
        checkEval(gather(a,m,20,0)+' '+gather(a,m,20,'0'), "20/388/20 20/388/20");
    

;__ce.end(undefined);
