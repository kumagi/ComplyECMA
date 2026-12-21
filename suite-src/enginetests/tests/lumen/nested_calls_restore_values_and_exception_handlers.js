/*---
description: lumen nested_calls_restore_values_and_exception_handlers
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function branch(x, token) {
            try {
                if (x % 17 === 0) throw token;
                if (x % 3 === 0) return token;
                return {value: x + this.bias};
            } catch (e) {
                if (x % 2) throw e;
                return {value: -x};
            }
        }
        function outer(o, x, token) {
            try {
                let r = o.branch(x, token);
                if (x % 13 === 0) throw token;
                return this.bias + r.value;
            } catch (e) { return this.bias - e.value; }
        }
        let a = {bias:5, outer}, b = {bias:9, branch}, total = 0;
        for (let k=0;k<4000;k++) total += a.outer(b,k,{value:k*3});
        checkEval(total, "8914052");
    

;__ce.end(undefined);
