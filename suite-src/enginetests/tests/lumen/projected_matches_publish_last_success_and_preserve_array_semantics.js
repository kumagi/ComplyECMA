/*---
description: lumen projected_matches_publish_last_success_and_preserve_array_semantics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw Error('assertion failed'); }
             function run() { 
        function collect(re, text, out, prefix) {
            var m;
            while ((m = re.exec(text)) !== null) {
                out.push(prefix + m[2] + "/" + m.index + "/" + m[1]);
            }
            assert(m === null && Object.is(re.lastIndex, 0));
        }
        const re = /([a-z]+)=(\d+)/dgu;
        for (let n=0; n<30; n++) {
            const out = [];
            collect(re, "🌍x=12 y=9", out, "@");
            collect(re, "z=5", out, "*");
            re.lastIndex = -0;
            collect(re, "none", out, "");
            assert(RegExp.$1 === "z" && RegExp.$2 === "5" && RegExp.input === "z=5");
            assert(out.join() === "@12/2/x,@9/7/y,*5/0/z");
            assert(Object.keys(out).join() === "0,1,2");
            const p = Object.getOwnPropertyDescriptor(out, 1);
            assert(p.enumerable && p.writable && p.configurable);
            out[1] = 42;
            assert(out.pop() === "*5/0/z" && out[1] === 42);
        }
        const partial = [];
        re.lastIndex = 4;
        collect(re, "a=6 b=7", partial, "!");
        assert(partial.join() === "!7/4/b");
         } run(); checkEval('passed', "passed");

;__ce.end(undefined);
