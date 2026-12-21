/*---
description: lumen bytecode::region::tests::forwarding_empty_scopes_keeps_distinct_mutable_captures
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function Pair(a,b){this.a=a;this.b=b}
        function factory(x){
            var state=new Pair(x,0);
            return function(){return function(){return function(y){state.a=state.a+y;return new Pair(state.a,y)}}}
        }
        function invoke(fn){return fn()}
        function combine(a,b,c){return a.a+b.a+c.a}
        function counter(seed){
            var open=invoke(function(){return function(x){return factory(x)}});
            var a=open(seed)()(), b=open(2)()();
            return combine(a(1),b(2),a(3))
        }
        for(var j=0;j<60;j++)counter(j);
        checkEval(counter(5), "19");
        

;__ce.end(undefined);
