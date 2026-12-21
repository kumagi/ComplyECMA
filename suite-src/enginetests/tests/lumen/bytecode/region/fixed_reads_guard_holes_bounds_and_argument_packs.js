/*---
description: lumen bytecode::region::tests::fixed_reads_guard_holes_bounds_and_argument_packs
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function Item(a,b){this.a=a;this.b=b}
        function applyFactory(f){return f()}
        function collect(){return arguments[0].a+arguments[1]+arguments.length}
        function lookup(a){return collect(a[14],a[15])}
        function lookupTrial(n){
            var make=applyFactory(function(){return function(x){return new Item(x,0)}});
            var a=new Array(n);
            if(n>=16){a[14]=make(n);a[15]=n}
            return lookup(a)
        }
        for(var j=0;j<60;j++)lookupTrial(16);
        lookupTrial(17)
;

        var failures=0;
        for(var size of [14,15])try{lookupTrial(size)}catch(e){if(e instanceof TypeError)++failures}
        checkEval(failures, "2");
        

;__ce.end(undefined);
