/*---
description: lumen direct_method_surplus_arguments_preserve_order_and_unwind
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/

        "use strict";
        function one(x) {
            let local;
            if (x % 53 === 0) throw this.token;
            if (local !== undefined) throw "surplus argument leaked";
            return x + this.delta;
        }
        function rest(x, ...more) { return more[0].value + more[1] + this.delta; }
        function variadic() { return arguments.length + arguments[1].value; }
        function drive(o, x) {
            let step = 0;
            try {
                return o.f(x, {value: ++step}, ++step, o, 7n, "extra") + step;
            } catch (e) {
                if (e !== o.token) throw e;
                return step;
            }
        }
        let o = {f:one, delta:3, token:{}}, sum = 0;
        for (let i = 0; i < 6000; i++) {
            if (i === 2300) o.f = rest;
            if (i === 3200) o.f = variadic;
            if (i === 4400) o.f = one;
            sum += drive(o, i);
        }
        checkEval(sum, "10793575");
        

;__ce.end(undefined);
