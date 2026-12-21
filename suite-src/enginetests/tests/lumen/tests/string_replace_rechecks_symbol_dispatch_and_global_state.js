/*---
description: lumen tests::string_replace_rechecks_symbol_dispatch_and_global_state
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

        let r = /a/g, results = [];
        function replace() { return "aba".replace(r, "x"); }
        results.push(replace());
        Object.defineProperty(r, Symbol.replace, {configurable: true, get() {
            results.push("own");
            return function(s, v) { return this === r ? s + v : "bad"; };
        }});
        results.push(replace());
        delete r[Symbol.replace];
        let original = RegExp.prototype[Symbol.replace];
        RegExp.prototype[Symbol.replace] = (s, v) => v + s;
        results.push(replace());
        Object.defineProperty(RegExp.prototype, Symbol.replace, {get() {
            results.push("proto");
            return original;
        }, configurable: true});
        results.push(replace());
        Object.defineProperty(RegExp.prototype, Symbol.replace, {value: original});
        let sticky = /a/gy;
        sticky.lastIndex = 2;
        results.push("aaba".replace(sticky, "z"), sticky.lastIndex);
        let empty = /(?:)/gu;
        results.push("🙂a".replace(empty, "_"), empty.lastIndex);
        checkEval(results.join("|"), "xbx|own|abax|xaba|proto|xbx|zzba|0|_\ud83d\ude42_a_|0");
        
});

testCase(1, function () {
checkThrows("TypeError", function () {
let r = /a/g; Object.freeze(r); "a".replace(r, "x")
});
});

;__ce.end(undefined);
