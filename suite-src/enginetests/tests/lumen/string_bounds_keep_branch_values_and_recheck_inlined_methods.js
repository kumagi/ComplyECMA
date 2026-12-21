/*---
description: lumen string_bounds_keep_branch_values_and_recheck_inlined_methods
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/

        "use strict";
        var read = function() { var k = this.i; return this.s.charCodeAt(k); };
        function loop(o) {
            let n = 0;
            while (o.i < o.s.length) {
                var c = o.read();
                n += c;
                o.i++;
            }
            return n;
        }
        function test(o) { return o.i < o.s.length && o.read(); }
        function past(o) { if (o.i >= o.s.length) return 1; return o.read(); }
        function Obj(s) { this.i = 0; this.s = s; }
        Obj.prototype.read = read;
        let a = new Obj("abcdef"), b = new Obj("xyz"), total = 0;
        function driver(a, b) {
            let n = 0;
            for (let j = 0; j < 800; j++) {
                let o = j%2 === 0 ? a : b;
                o.i = 0;
                n += test(o) + past(o) + loop(o);
            }
            return n;
        }
        for (let j = 0; j < 3; j++) total += driver(a, b);
        let log = "";
        a.i = 0;
        a.read = function(){ log += "X"; return 2; };
        total += loop(a);
        Object.defineProperty(a, "read", {get(){
            log += "M"; return function(){return 5;};
        }});
        for (let i of [-1, -0.5, 0, 1.5, 6, Infinity, NaN, "2", {valueOf(){log+="C";return 1}}]) {
            a.i = i;
            log += [test(a),past(a)].join(",") + "/";
        }
        let wrapped = {get i(){log+="I";return 0},get s(){log+="S";return "𐀀"},read};
        total += test(wrapped) + past(wrapped);
        checkEval(total + ":" + log, "1783404:XXXXXX5,5/5,5/5,5/5,5/false,1/false,1/false,5/5,5/5,5/ISISISIS");
        

;__ce.end(undefined);
