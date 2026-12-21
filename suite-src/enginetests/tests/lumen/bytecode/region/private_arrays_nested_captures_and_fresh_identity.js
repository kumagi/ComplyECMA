/*---
description: lumen bytecode::region::tests::private_arrays_nested_captures_and_fresh_identity
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function Cell(x,y){this.x=x;this.y=y}
        function useFactory(f,x){return f(x)}
        function consume(a){return a[0]===a[1] ? -1 : a[0].x+a[1].y}
        function trial(x){
            var make=useFactory(function(a){
                var inc=function(b){return new Cell(a,b)};
                return inc;
            },x);
            var a=new Array(2);
            a[0]=make(x);
            a[1]=make(x);
            return consume(a)
        }
        var total=0;
        for(var j=0;j<60;j++)total+=trial(j);
        total
;

        var traps=0;
        Object.defineProperty(Array.prototype,"0",{set:function(){++traps},get:function(){return new Cell(40,0)}});
        var answer=trial(2);
        checkEval(answer*100+traps, "4201");
    

;__ce.end(undefined);
