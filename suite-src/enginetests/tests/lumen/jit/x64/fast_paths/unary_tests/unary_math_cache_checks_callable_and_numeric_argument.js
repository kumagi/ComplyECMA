/*---
description: lumen jit::x64::fast_paths::unary_tests::unary_math_cache_checks_callable_and_numeric_argument
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var mul=Math.imul, obj={op:mul}, order="";
            function product(x,y) {return mul(x,y);}
            function via(x,y) {return obj.op(x,y);}
            for(var j=0;j<2000;j++){
                check(product(4294967295,j)===-j);
                check(via(-3.99,j+0.25)===-3*j);
            }
            check(product(2**40+7,3)===21 && product(2**70,3)===0);
            check(via(Infinity,2)===0 && via(NaN,2)===0 && Object.is(via(-0,1),0));
            check(product({valueOf(){order+="a";return 7;}},{valueOf(){order+="b";return 6;}})===42 && order==="ab");
            obj.op=function(x,y){return this===obj ? x+y : -1;};
            check(via(3,4)===7);
            var f=Math.floor, a={op:Math.abs}, count=0;
            function call(x) {return f(x);}
            function method(x) {return a.op(x);}
            function check(ok){if(!ok)throw Error("math");}
            for(var i=0;i<3000;++i){
                check(call(-i-0.75)===-i-1);
                check(method(-i)===i);
            }
            check(Object.is(call(-0),-0) && Object.is(method(-0),0));
            check(Number.isNaN(call(NaN)) && method(-Infinity)===Infinity);
            check(call({valueOf(){count++;return -1.2;}})===-2 && count===1);
            try{method({valueOf(){throw 42;}});}catch(e){check(e===42);count++;}
            check(count===2);
            a.op=Math.sqrt;
            check(method(9)===3 && Object.is(method(-0),-0));
            a.op=function(x){return this===a ? x*7 : 0;};
            check(method(6)===42);
            f=new Proxy(Math.floor,{apply(t,r,args){return args[0]+12;}});
            check(call(1.25)===13.25);
            checkEval(true, "true");
        

;__ce.end(undefined);
