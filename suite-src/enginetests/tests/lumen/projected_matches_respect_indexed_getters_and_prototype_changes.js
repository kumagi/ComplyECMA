/*---
description: lumen projected_matches_respect_indexed_getters_and_prototype_changes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw Error('assertion failed'); }
             function run() { 
        const subjects = ["11 22"];
        function collect(n) {
            var r = /(\d+)/g, out = [], m;
            while ((m = r.exec(subjects[n]))) out.push(m[1]);
            return out;
        }
        for (let n=0; n<30; n++) assert(collect(0).join() === "11,22");
        let reads = 0;
        Object.defineProperty(subjects, 0, {configurable:true, get() {
            reads++;
            return reads === 1 ? "33" : "44 55";
        }});
        assert(collect(0).join() === "33,55" && reads === 3);
        Object.defineProperty(subjects, 0, {value:"66 77"});
        const push = Array.prototype.push;
        let count = 0;
        Array.prototype.push = function (v) { count++; return push.call(this, "p" + v); };
        assert(collect(0).join() === "p66,p77" && count === 2);
        Array.prototype.push = push;
        let intercepted;
        Object.defineProperty(Array.prototype, 0, {configurable:true, set(x) {intercepted=x;}});
        const result = collect(0);
        delete Array.prototype[0];
        assert(intercepted === "66" && result.length === 2 && !(0 in result) && result[1] === "77");
         } run(); checkEval('passed', "passed");

;__ce.end(undefined);
