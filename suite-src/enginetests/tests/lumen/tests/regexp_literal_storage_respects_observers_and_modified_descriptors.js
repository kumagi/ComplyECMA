/*---
description: lumen tests::regexp_literal_storage_respects_observers_and_modified_descriptors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function fresh() { return /x/g; }
        function dirty(n) {
            const r = fresh();
            if (n === 0) Object.freeze(r);
            if (n === 1) r.extra = 1;
            if (n === 2) Object.setPrototypeOf(r, null);
            if (n === 3) r.lastIndex = {valueOf(){ throw "leaked"; }};
        }
        for (let i = 0; i < 4; i++) {
            dirty(i);
            const r = fresh();
            if (r.extra !== undefined || !Object.isExtensible(r) || !r.test("x")) throw "modified";
        }
        const saved = [];
        const original = RegExp.prototype.exec;
        RegExp.prototype.exec = function(s) {
            saved.push(this);
            return original.call(this, s);
        };
        function probe() { return /q/g.test("q"); }
        for (let i = 0; i < 100; i++) {
            if (!probe()) throw "test";
            if (i % 20 === 0) $262.gc();
        }
        RegExp.prototype.exec = original;
        if (new Set(saved).size !== 100 || saved[0].lastIndex !== 1) throw "escaped receiver";
        checkEval("passed", "passed");
        

;__ce.end(undefined);
