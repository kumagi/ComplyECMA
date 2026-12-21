/*---
description: lumen alternating_stack_bounds_survive_nested_calls_and_throws
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function small(token) { return token; }
        function wide(token) {
            const a = [token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token,token];
            if (token.fail) throw a[194];
            return a[0] === a[194] ? a[0] : null;
        }
        function nest(n, fn, token) {
            if (!n) return fn(token);
            const keep = token;
            const result = nest(n-1, fn, token);
            if (result !== keep) throw 'clobbered';
            return result;
        }
        for (let i=0; i<420; i++) {
            const token = {fail:i%17===0};
            let result;
            try { result = nest(i%19, token.fail || i%2 ? wide : small, token); }
            catch (e) { if (e!==token || !token.fail) throw 'unwind'; continue; }
            if (token.fail || result!==token) throw 'wrong result';
        }
        checkEval('passed', "passed");
        

;__ce.end(undefined);
