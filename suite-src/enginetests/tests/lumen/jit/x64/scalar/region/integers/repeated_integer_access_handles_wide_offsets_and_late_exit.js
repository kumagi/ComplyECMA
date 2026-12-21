/*---
description: lumen jit::x64::scalar::region::integers::tests::repeated_integer_access_handles_wide_offsets_and_late_exit
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var view=new Int16Array(48), log=[];
            function probe(i) {
                var j=i>>>0;
                var x=view[j];
                var y=view[j+1];
                var z=view[j-2];
                var w=view[j-2147483648];
                return [x,y,z,w].join(',');
            }
            function mutate(n, seed) {
                var i=1,h=seed;
                while (true) {
                    var x=view[i-1], y=view[i+1];
                    var z=(x^y)+h;
                    view[i]=z;
                    h=(view[i]+x)|0;
                    if(h<0)h=h^y;
                    view[i+1]=h^i;
                    i=(i+1)|0;
                    if(i>=n)break;
                }
                return [i,h,z,view[46],view[47]].join(',');
            }
            for(var j=0;j<400;++j){mutate(46,j);probe(j&31);}
            for(var seed of [0,1.5,2147483647,-2147483648,-0,NaN]) log.push(mutate(50,seed));
            for(var i of [-1,0,1,46,47,2147483648,4294967295])log.push(probe(i));
            view=new Uint8Array(16);
            log.push(mutate(20,15),probe(0));
            checkEval(log.join('|'), "50,0,0,-29445,13300|50,0,0,-2199,21912|50,0,0,-15691,-13679|50,0,0,594,5889|50,0,0,24738,13440|50,0,0,-27321,-24719|,,,|0,0,,|0,21792,,|-27321,-24719,-8191,|-24719,,29923,|,,,0|,,,|20,0,0,,|0,15,,");
        

;__ce.end(undefined);
