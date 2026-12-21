/*---
description: lumen warmed_capture_elements_detach_on_writes_and_reflection
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw Error('assertion failed'); }
             function run() { 
        const input = "blue=52";
        const r = /([a-z]+)=(\d+)(!)?/g;
        function next() { r.lastIndex = 0; return r.exec(input); }
        next();
        const saved = next();
        for (let n=0; n<100; n++) {
            const m = next();
            assert(m !== saved && m.join() === "blue=52,blue,52,");
            assert(Object.hasOwn(m, 3) && m[3] === undefined);
            m[1] = n;
            Object.defineProperty(m, "2", {get(){return 10;}});
            delete m[0];
            m.push("extra");
            m.length = 1;
            assert(saved[0] === input && saved[1] === "blue" && saved[2] === "52");
            assert(saved.length === 4 && saved.index === 0);
        }
        const frozen = Object.freeze(next());
        const fresh = next();
        fresh[1] = "red";
        assert(frozen[1] === "blue" && next()[1] === "blue");
         } run(); checkEval('passed', "passed");

;__ce.end(undefined);
