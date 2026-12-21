/*---
description: lumen bytecode::literal_factory::tests::distinct_subtrees_do_not_install_a_recipe
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function split(n,x) {
            if(n===0) return {value:x};
            return {a:split(n-1,2*x+0), b:split(n-1,2*x+1)};
        }
        function sum(t){return t.a ? sum(t.a)+sum(t.b) : t.value}
        var total=0;
        for(var i=0;i<100;i++) total+=sum(split(4,i));
        checkEval(total, "1279200");
    

;__ce.end(undefined);
