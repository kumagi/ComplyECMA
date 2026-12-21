/*---
description: lumen tests::regexp_replacement_rechecks_exec_after_coercion_and_observes_last_index
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

        let hits = [], r = /a/g;
        let replacement = {toString() {
            Object.defineProperty(r, "exec", {get() {
                hits.push("get");
                return function() { hits.push("call"); return null; };
            }});
            return "b";
        }};
        let a = "a".replace(r, replacement);
        let sticky = /a/y;
        sticky.lastIndex = {valueOf() {hits.push("index"); return 1;}};
        let b = "ba".replace(sticky, "c");
        let plain = /b/;
        Object.defineProperty(plain, "flags", { get() {
            hits.push("flags");
            plain.exec = () => null;
            return "";
        }});
        let c = "b".replace(plain, "z");
        checkEval([a,b,c,sticky.lastIndex,hits.join(",")].join("|"), "a|bc|b|2|get,call,index,flags");
        
});

testCase(1, function () {
checkThrows("TypeError", function () {
let r = /a/y; Object.freeze(r); "a".replace(r, "x")
});
});

;__ce.end(undefined);
