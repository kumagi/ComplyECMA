/*---
description: lumen bytecode::literal_factory::tests::full_traversal_retires_the_lazy_program
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function tree(n) {
            if (!n) return {v:3};
            return {a:tree(n-1), b:tree(n-1)};
        }
        function visit(t) { return t.a ? visit(t.a)+visit(t.b) : t.v; }
        var sum=0;
        for(var i=0;i<300;i++) sum+=visit(tree(3));
        checkEval(sum, "7200");
    

;__ce.end(undefined);
