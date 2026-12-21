/*---
description: lumen many_live_targets_survive_replacement_exceptions_and_reentry
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function invoke(table, k, x) { return table[k](x); }
        const table = [], bias = [];
        table.seed = 7;
        function make(n) { return function(x) { return this.seed + n - x; }; }
        for (let i = 0; i < 173; i++) table[i] = make(bias[i] = i);
        for (let i = 0; i < 6000; i++) {
            const k = (i * 31) % table.length;
            if (i % 79 === 0) table[k] = make(bias[k] = -i);
            if (invoke(table, k, i) !== table.seed + bias[k] - i) throw i;
        }
        table[1] = function(x) {
            this.seed = 32;
            this[1] = make(42);
            throw invoke(this, 1, x);
        };
        let caught;
        try { invoke(table, 1, 12); } catch (e) { caught = e; }
        if (caught !== 62 || invoke(table, 1, 0) !== 74) throw 'reentry';
        table[1] = Math.abs;
        if (invoke(table, 1, -9) !== 9) throw 'native';
        checkEval('passed', "passed");
    

;__ce.end(undefined);
