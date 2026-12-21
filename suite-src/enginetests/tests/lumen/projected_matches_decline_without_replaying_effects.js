/*---
description: lumen projected_matches_decline_without_replaying_effects
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw Error('assertion failed'); }
             function run() { 
        function collect(re, text, out) {
            var m;
            while ((m = re.exec(text)) !== null) out.push(m[1] + "-" + m[2]);
            return out;
        }
        const re = /(a)(b)?/g;
        for (let j=0;j<30;j++) assert(collect(re,"ab a",[]).join() === "a-b,a-undefined");
        const log = [];
        const target = {push(x) {log.push(x, re.lastIndex);}};
        collect(re,"ab a",target);
        assert(log.join() === "a-b,2,a-undefined,4");
        let calls = 0;
        re.exec = function() { return ++calls === 1 ? ["", "one","two"] : null; };
        assert(collect(re,"ab",[]).join() === "one-two" && calls === 2);
        delete re.exec;
        const frozen = Object.freeze([]);
        let threw = false;
        try { collect(re, "ab a", frozen); } catch (e) { threw = e instanceof TypeError; }
        assert(threw && re.lastIndex === 2 && RegExp.$2 === "b");
         } run(); checkEval('passed', "passed");

;__ce.end(undefined);
