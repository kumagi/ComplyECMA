/*---
description: lumen global_captures_are_fresh_and_keep_legacy_state
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw Error('assertion failed'); }
             function run() { 
        const re = /(?<key>[a-z]+)(?:=(\d+))?/dgu;
        const text = "🌍cat=42 dog";
        for (let n = 0; n < 8; n++) {
            const m = re.exec(text);
            assert(m.index === 2 && m.input === text && re.lastIndex === 8);
            assert(m[1] === "cat" && m.groups.key === "cat" && m[2] === "42");
            assert(m.indices.groups.key.join() === "2,5" && m.indices[2].join() === "6,8");
            assert(Object.keys(m).join() === "0,1,2,index,input,groups,indices");
            assert(RegExp.$2 === "42" && RegExp.leftContext === "🌍");
            m[1] = m.groups.key = "changed";
            m.indices.groups.key[0] = 0;
            delete m.index;
            const next = re.exec(text);
            assert(next.index === 9 && next[2] === undefined && next.indices[2] === undefined);
            assert(re.exec(text) === null && re.lastIndex === 0 && RegExp.$1 === "dog");
        }
         } run(); checkEval('passed', "passed");

;__ce.end(undefined);
