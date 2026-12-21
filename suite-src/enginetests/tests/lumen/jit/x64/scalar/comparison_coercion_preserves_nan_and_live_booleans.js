/*---
description: lumen jit::x64::scalar::tests::comparison_coercion_preserves_nan_and_live_booleans
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function convert(x,y){
                var a=x<y;
                a=a<<31;
                var b=(x===y)^1;
                var c=x!=y;
                c=c&7;
                var d=x>=y;
                var e=d|4;
                return [a,b,c,d,e,typeof d].join(',');
            }
            for(var i=0;i<400;++i)convert(i,99);
            var v=[-0,0,1.5,Infinity,NaN,'2',true,null],log=[];
            for(var x of v)for(var y of v)log.push(convert(x,y));
            log.push(convert({valueOf(){log.push("value");return 2;}},3));
            try{convert({valueOf(){throw 19;}},1);}catch(e){log.push(e);}
            checkEval(log.join('|'), "0,0,0,true,5,boolean|0,0,0,true,5,boolean|-2147483648,1,1,false,4,boolean|-2147483648,1,1,false,4,boolean|0,1,1,false,4,boolean|-2147483648,1,1,false,4,boolean|-2147483648,1,1,false,4,boolean|0,1,1,true,5,boolean|0,0,0,true,5,boolean|0,0,0,true,5,boolean|-2147483648,1,1,false,4,boolean|-2147483648,1,1,false,4,boolean|0,1,1,false,4,boolean|-2147483648,1,1,false,4,boolean|-2147483648,1,1,false,4,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|0,0,0,true,5,boolean|-2147483648,1,1,false,4,boolean|0,1,1,false,4,boolean|-2147483648,1,1,false,4,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|0,0,0,true,5,boolean|0,1,1,false,4,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|0,1,1,false,4,boolean|0,1,1,false,4,boolean|0,1,1,false,4,boolean|0,1,1,false,4,boolean|0,1,1,false,4,boolean|0,1,1,false,4,boolean|0,1,1,false,4,boolean|0,1,1,false,4,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|-2147483648,1,1,false,4,boolean|0,1,1,false,4,boolean|0,0,0,true,5,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|-2147483648,1,1,false,4,boolean|-2147483648,1,1,false,4,boolean|0,1,1,false,4,boolean|-2147483648,1,1,false,4,boolean|0,0,0,true,5,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|0,1,1,true,5,boolean|-2147483648,1,1,false,4,boolean|-2147483648,1,1,false,4,boolean|0,1,1,false,4,boolean|-2147483648,1,1,false,4,boolean|-2147483648,1,1,false,4,boolean|0,0,0,true,5,boolean|value|value|value|-2147483648,1,1,false,4,boolean|19");
        

;__ce.end(undefined);
