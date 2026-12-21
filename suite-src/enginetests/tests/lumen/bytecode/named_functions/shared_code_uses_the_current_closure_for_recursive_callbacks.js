/*---
description: lumen bytecode::named_functions::shared_code_uses_the_current_closure_for_recursive_callbacks
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function make(tag) {
            return function visit(depth, next) {
                if (depth) return next(visit, depth - 1);
                return [visit, tag];
            };
        }
        function step(f, n) { return f(n, step); }
        const a = make(1), b = make(2);
        function drive(f, tag) {
            const pair = f(3, step);
            if (pair[0] !== f || pair[1] !== tag) throw 'wrong closure';
        }
        for (let i = 0; i < 300; i++) { drive(a, 1); drive(b, 2); }
        const F = function Inner() { this.original = Inner; };
        if (new F().original !== F) throw 'wrong constructor';
        const shadow = function name() { var name = 3; return name; };
        if (shadow() !== 3) throw 'wrong shadow';
        checkEval('passed', "passed");
    

;__ce.end(undefined);
