/*---
description: lumen bytecode::region::tests::fused_local_replacement_requires_a_fresh_guard
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var writes=0;
        function Row(a,b){this.a=a;this.b=b}
        function apply(f){return f()}
        function read(row){
            ++writes;
            var values=row.a;
            var first=values[0];
            values=row.b;
            return first+values[0]
        }
        function query(n){
            var make=apply(function(){return function(x){return [x]}});
            var other=null;
            if(n>=0)other=make(n);
            return read(new Row(make(3),other))
        }
        for(var j=0;j<60;j++)query(j);
        query(4)
;
checkEval((0, eval)("try{query(-1)}catch(e){if(e instanceof TypeError)writes}"), "62");

;__ce.end(undefined);
