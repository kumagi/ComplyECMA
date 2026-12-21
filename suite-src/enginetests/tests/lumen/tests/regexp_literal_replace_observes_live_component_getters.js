/*---
description: lumen tests::regexp_literal_replace_observes_live_component_getters
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let r = /a/g, seen = [];
        r.lastIndex = {valueOf() { throw "global reset must skip coercion"; }};
        let warm = "aba".replace(r, "x");
        let replacement = {toString() {
            Object.defineProperty(r, "global", {get() { seen.push("own"); return true; }});
            return "y";
        }};
        let own = "aba".replace(r, replacement);
        Object.defineProperty(RegExp.prototype, "sticky", {get() {
            seen.push("prototype");
            this.exec = () => null;
            return false;
        }});
        let inherited = "aba".replace(/a/g, "z");
        checkEval([warm, own, inherited, r.lastIndex, seen.join(",")].join("|"), "xbx|yby|aba|0|own,prototype");
        

;__ce.end(undefined);
