/*---
description: lumen bytecode::region::tests::local_receiver_checks_expire_on_fused_stores_and_joins
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var visits=0;
        function Entry(a,b){this.a=a;this.b=b}
        function build(f){return f()}
        function replace(a){a[1]=a[0]+2;return a}
        function inspect(x,i,mode){
            ++visits;
            var row=x.a;
            var first=row[0];
            replace(row);
            if(first!==row[0])return -1;
            var second=row[i];
            if(mode===1)row=x.b;
            if(mode===2)x=row[2];
            return first+second+row[1]+x.a[0]
        }
        function probe(mode,i){
            var make=build(function(){return function(a){return new Entry(a,null)}});
            return inspect(make([3,mode,null]),i,mode)
        }
        for(var j=0;j<60;j++)probe(0,1);
        probe(0,0)
;

        var caught=0;
        for(var mode of [1,2])try{probe(mode,1)}catch(e){if(e instanceof TypeError)++caught}
        var keyCalls=0;
        var result=probe(0,{toString:function(){++keyCalls;return "1"}});
        checkEval([visits,caught,keyCalls,result,probe(0,9)].join("/"), "64/2/1/16/NaN");
        

;__ce.end(undefined);
