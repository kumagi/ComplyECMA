/*---
description: lumen string_field_calls_guard_bounds_identity_and_effect_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function next() {
            if (this.i < this.s.length) return this.s.charCodeAt(this.i);
            return -1;
        }
        function point(o, i) {
            if (i < o.s.length) return o.s.codePointAt(i);
            return -2;
        }
        function direct(o) { return o.s.charCodeAt(o.i); }
        let o = {i:1, s:"hello", next}, sum = 0, log = "";
        for (let j=0; j<5000; j++) {
            o.i = j%5;
            sum += o.next() + point(o, o.i) + direct(o);
        }
        for (let s of ["ab", "𝄞x", "\ud800", "é", ""]) {
            o.s = s;
            for (let i of [-Infinity, -1, -0.5, -0, 0.5, 1, 2, 3, NaN, Infinity, "1", null, true, undefined]) {
                o.i = i;
                log += [o.next(), point(o, i), direct(o)].join(",") + "/";
            }
        }
        o.i = 0; o.s = "again";
        let original = String.prototype.charCodeAt;
        String.prototype.charCodeAt = function(i){ log += "call"; return i+200; };
        sum += o.next() + direct(o);
        Object.defineProperty(String.prototype, "charCodeAt", {
            configurable:true, get(){ log += "M"; o.i++; return original; }
        });
        sum += o.next() + direct(o);
        Object.defineProperty(String.prototype, "charCodeAt", {
            value:original, configurable:true, writable:true
        });
        let p = {get i(){log += "I";return 1}, get s(){log += "S";return "xyz"}, next};
        sum += p.next() + direct(p);
        o.i = {valueOf(){log += "V";return 1;}};
        sum += o.next();
        o.s = {get length(){log += "L"; return 3},charCodeAt(){throw 42}};
        try { o.next(); } catch (e) { log += e }
        checkEval(sum + ":" + log, "1596945:NaN,,NaN/NaN,,NaN/97,97,97/97,97,97/97,97,97/98,98,98/-1,-2,NaN/-1,-2,NaN/-1,-2,97/-1,-2,NaN/98,98,98/97,97,97/98,98,98/-1,-2,97/NaN,,NaN/NaN,,NaN/55348,119070,55348/55348,119070,55348/55348,119070,55348/56606,56606,56606/120,120,120/-1,-2,NaN/-1,-2,55348/-1,-2,NaN/56606,56606,56606/55348,119070,55348/56606,56606,56606/-1,-2,55348/NaN,,NaN/NaN,,NaN/55296,55296,55296/55296,55296,55296/55296,55296,55296/-1,-2,NaN/-1,-2,NaN/-1,-2,NaN/-1,-2,55296/-1,-2,NaN/-1,-2,NaN/55296,55296,55296/-1,-2,NaN/-1,-2,55296/NaN,,NaN/NaN,,NaN/233,233,233/233,233,233/233,233,233/-1,-2,NaN/-1,-2,NaN/-1,-2,NaN/-1,-2,233/-1,-2,NaN/-1,-2,NaN/233,233,233/-1,-2,NaN/-1,-2,233/NaN,,NaN/NaN,,NaN/NaN,,NaN/-1,-2,NaN/-1,-2,NaN/-1,-2,NaN/-1,-2,NaN/-1,-2,NaN/-1,-2,NaN/-1,-2,NaN/-1,-2,NaN/-1,-2,NaN/-1,-2,NaN/-1,-2,NaN/callcallMMISSISIVVLV42");
        

;__ce.end(undefined);
