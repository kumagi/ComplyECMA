/*---
description: lumen exact_search_offsets_and_program_changes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw Error('assertion failed'); }
             function run() { 
        const a = /(a+)/gy, b = /(b+)/gy, empty = /(?=(a))/g;
        for (let n = 0; n < 8; n++) {
            a.lastIndex = 1;
            assert(a.exec("xaa")[1] === "aa");
            a.lastIndex = 2;
            assert(a.exec("xaa")[1] === "a");
            a.lastIndex = 1;
            assert(a.exec("xbb") === null && a.lastIndex === 0);
            b.lastIndex = 1;
            assert(b.exec("xbb")[1] === "bb");
            assert(empty.exec("aa")[1] === "a" && empty.lastIndex === 0);
        }
        a.lastIndex = { valueOf() { a.compile("(x)", "g"); return 0; } };
        assert(a.exec("xaa")[1] === "x");
        a.lastIndex = 0;
        Object.defineProperty(a, "lastIndex", {writable:false});
        let threw = false;
        try { a.exec("xaa"); } catch (e) { threw = e instanceof TypeError; }
        assert(threw);
         } run(); checkEval('passed', "passed");

;__ce.end(undefined);
