/*---
description: lumen bytecode::activation::tests::hoisted_siblings_keep_identity_across_collection_and_reassignment
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function make(seed,overridden) {
                return [() => [A,b,c,d,e,f,g,h], () => b = () => 99, () => overridden(), () => gen];
                function overridden() { return seed + 2; }
                function* gen() { yield seed; }
                function A(x) { this.value = x + seed; }
                function b(n) { return n ? c(n-1) : seed; }
                function c(n) { return n ? b(n-1) : seed+1; }
                function d() {} function e() {} function f() {}
                function g() {} function h() {}
            }
            var left = make(4,0), right = make(7,0);
;

                if(left[2]()!==6 || right[3]()().next().value!==7) throw "hoist";
                right[1]();
                const a=left[0](), r=right[0](), A=a[0];
                if (A.name !== "A" || A.length !== 1 || A.prototype.constructor !== A ||
                    (new A(2)).value !== 6 || a[1](3)!==5 || r[1]()!==99) throw "function";
                for(let i=0;i<8;i++) {
                    if(a[i]!==left[0]()[i] || a[i]===r[i]) throw "identity";
                }
                left[1]();
                if(a[2](1)!==99 || a[1]===left[0]()[1]) throw "assignment";
                checkEval('passed', "passed");
            

;__ce.end(undefined);
