/*---
description: lumen jit::x64::scalar::region::tests::cold_call_preceding_guarded_leaf_preserves_effects
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var src=new Uint16Array(64), dst=new Int32Array(64), effects=[];
            function first(x){effects.push(x);return -x;}
            function second(x){if(x>=0)return x;return 0-x;}
            function walk(n,m) {
                var i=1,acc=0;
                while(true) {
                    var x=src[i],y=src[i-1];
                    if(i===m){
                        if(first(x)<first(y))acc=(acc+52)|0;
                    }
                    if(second(x)>second(y))acc=(acc+x)|0;
                    else acc=(acc-y)|0;
                    dst[i]=acc^x;
                    src[i]=x+y;
                    i=(i+1)|0;
                    if(i>=n)break;
                }
                return acc;
            }
            for(var i=0;i<src.length;i++)src[i]=i*60113;
            for(var i=0;i<500;++i)walk(62,100);
            walk(63,7);
            var orig=second;
            second=function(x){effects.push(x);if(effects.length===12)throw 55;return 0-x;};
            try{walk(48,128);}catch(e){effects.push(e);}
            second=orig;
            first=new Proxy(second,{apply(f,r,args){
                effects.push(args[0]);src=new Int16Array(src.buffer);return f(args[0]);
            }});
            checkEval([walk(63,7),dst.join(),src.join(),effects.join()].join('|'), "183430|0,0,19320,0,-15873,19019,126741,177887,-118405,154067,189654,167225,219668,-174828,-173969,-165430,-167259,226405,-165856,-163621,-104869,138614,148369,178385,214097,-223156,190599,-213118,-213411,196957,251576,265235,-243949,278579,-246493,263571,324179,-281074,277833,269188,-247521,-257665,254346,291642,262165,-259216,258544,237131,-224474,-220570,-181690,199041,-165375,207388,-180004,-146916,163996,-166441,137042,-124531,161933,182760,195992,0|0,-5423,13897,-23003,-20883,32715,14957,-3071,-31331,-14282,14373,-25819,-23515,9637,7205,1829,37,32133,28965,2981,-19675,-14619,-13531,18341,-26331,32261,-27611,26917,10277,-28507,-24539,-10971,23589,-9995,-26203,3557,20133,9349,9893,10725,421,-11403,-8155,12069,15397,6053,13349,23333,10277,-8251,-18651,-2395,-25307,-19867,13605,-3419,24357,22597,31781,7461,-32731,-11611,963,-13969|65266,47778,60113,0,24743,60113,9316,19320,39020,28636,53598,2120,55,47508,14957");
        

;__ce.end(undefined);
