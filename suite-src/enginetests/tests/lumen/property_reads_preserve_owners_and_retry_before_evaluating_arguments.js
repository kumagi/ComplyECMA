/*---
description: lumen property_reads_preserve_owners_and_retry_before_evaluating_arguments
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function fields(o) { return [o.first, o.second, o.third, o.fourth]; }
        function invoke(o, argument) { return o.method(argument()); }
        function original(x) { return this.first === x; }
        const proto = {method: original};
        const o = Object.create(proto);
        const symbol = Symbol('key'), child = {};
        const values = [child, 'abc', symbol, undefined, false, true, null,
                        -0, NaN, 3.25, 9007199254740993n];
        o.first = child; o.second = 2; o.third = 'abc'; o.fourth = symbol;
        function arg() { return child; }
        for (let i = 0; i < 500; ++i) {
            if (!invoke(o, arg) || fields(o)[3] !== symbol) throw 'warm';
        }
        for (const v of values) {
            o.first = o.second = o.third = o.fourth = v;
            const row = fields(o);
            for (let i = 0; i < 4; ++i) if (!Object.is(row[i], v)) throw 'tag';
        }
        let log = '';
        function next() { log += 'a'; return 42; }
        proto.method = 1n;
        try { invoke(o, next); } catch (err) { if (err instanceof TypeError) log += 't'; }
        Object.defineProperty(proto, 'method', {get() {
            log += 'g';
            return function(x) { if (this === o && x === 42) log += 'm'; };
        }});
        invoke(o, next);
        Object.defineProperty(o, 'second', {get() { log += 's'; return child; }});
        if (fields(o)[1] !== child) throw 'stale';
        checkEval(log, "atgams");
    

;__ce.end(undefined);
