/*---
description: lumen shared_constructor_and_recursive_methods_restore_the_callers_frame
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function Box(x, next) {
            this.x = x;
            this.inner = next ? new Box(x+1, false) : null;
        }
        function pick(x) {
            if (x < 0) throw this;
            return this.bias + x;
        }
        function add(a,b,c) { return a.x + b + c.x; }
        function walk(o, n) {
            var sum = 0;
            for (var i=0; i<n; i++) {
                try {
                    sum += add(new Box(i,false), o.pick(i%31-1), new Box(i,true).inner);
                } catch (e) {
                    if (e !== o) throw e;
                    sum += o.pick(1);
                }
            }
            return sum;
        }
        checkEval(walk({pick:pick, bias:9}, 3000), "8780341");
        

;__ce.end(undefined);
