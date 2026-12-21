/*---
description: lumen arithmetic_calls_preserve_operands_and_method_lookup_on_misses
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function add(x,y,z){return x+y+z;}
        function sub(x,y,z){return x-y-z;}
        function call(f,x,y,z){return f(x,y,z);}
        function method(x){return this.base*x+this.delta;}
        function invoke(obj,x){return obj.f(x);}
        const a={base:2,delta:1,f:method}, b={other:5,base:4,delta:3,f:method};
        const out=[];
        for(let i=0;i<60;i++)out.push(call(i&1?add:sub,i,2,3),invoke(a,i));
        out.push(invoke(b,2),invoke(a,3),call(add,'a',2,3),call(add,1n,2n,3n));
        let hits=0;
        Object.defineProperty(a,'base',{get(){hits++;return 6;}});
        out.push(invoke(a,2),hits);
        Object.defineProperty(b,'delta',{get(){throw 'getter';}});
        try{invoke(b,2);}catch(e){out.push(e);}
        out.push(call(add,{valueOf(){hits++;return 4;}},2,3),hits);
        try{call(sub,1n,2,3);}catch(e){out.push(e.name);}
        function four(a,b,c,d){return (a+b)*(c-d);}
        function constant(){return 17;}
        function missing(x,y){return x+y;}
        function loop(){
            let n=0;
            for(let i=0;i<10000;i++)n+=four(1,2,3,4)+constant();
            return n;
        }
        out.push(loop(),call(missing,1,2,{}),call(constant,1,2,3));
        checkEval(out.join('|'), "-5|1|6|3|-3|5|8|7|-1|9|10|11|1|13|12|15|3|17|14|19|5|21|16|23|7|25|18|27|9|29|20|31|11|33|22|35|13|37|24|39|15|41|26|43|17|45|28|47|19|49|30|51|21|53|32|55|23|57|34|59|25|61|36|63|27|65|38|67|29|69|40|71|31|73|42|75|33|77|44|79|35|81|46|83|37|85|48|87|39|89|50|91|41|93|52|95|43|97|54|99|45|101|56|103|47|105|58|107|49|109|60|111|51|113|62|115|53|117|64|119|11|7|a23|6|13|1|getter|9|2|TypeError|140000|3|17");
    

;__ce.end(undefined);
