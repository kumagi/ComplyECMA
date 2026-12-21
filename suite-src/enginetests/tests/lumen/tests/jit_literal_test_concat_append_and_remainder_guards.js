/*---
description: lumen tests::jit_literal_test_concat_append_and_remainder_guards
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function check(x) { if (!x) throw Error("guard failed"); }
            function literal(s) { var re = /(.)(z)/gu; return re.test(s); }
            function sticky(s) { return /(a)/y.test(s); }
            function live(s) { var re = /a/g; re.test(s); return re.lastIndex; }
            function append(a,b) { result += a + b; }
            function cat(s,x) { return s.concat(x); }
            function rem(n) { return n % 8; }
            var result = "", alias;
            for (var j=0; j<300; j++) {
                check(literal("az") && !literal("ab") && sticky("a") && !sticky("ba"));
                check(live("ba") === 2 && cat("s", j) === "s" + j);
                append("a", "b");
                check(rem(j) === (j & 7));
            }
            check(literal("x😀z") && RegExp.$1 === "😀" && RegExp.$2 === "z");
            var exec = RegExp.prototype.exec, test = RegExp.prototype.test, saved = [];
            RegExp.prototype.exec = function() { saved.push(this); return null; };
            check(!literal("az") && !literal("az") && saved[0] !== saved[1]);
            RegExp.prototype.exec = exec;
            Object.defineProperty(RegExp.prototype,"test",{configurable:true,get:function(){
                saved.push(this); return function() { return this === saved[2]; };
            }});
            check(literal("no") && saved.length === 3);
            Object.defineProperty(RegExp.prototype,"test",{value:test,writable:true,configurable:true});
            check(!literal({toString:function(){ RegExp.prototype.exec=function(){return null;}; return "az"; }}));
            RegExp.prototype.exec = exec;
            check(literal("bz") && RegExp.$1 === "b");
            alias = result;
            append(1,2);
            append("\ud83d", "\ude00");
            append("", "\ud83d");
            append("", "\ude00");
            check(alias.length === 600 && result === alias + "3😀😀");
            var concat = String.prototype.concat;
            String.prototype.concat = function(x) { return x; };
            check(cat("abc", 42) === 42);
            String.prototype.concat = concat;
            var caught = false;
            try { cat("a", {toString:function(){throw 42;}}); } catch(e) { caught = e === 42; }
            check(caught && cat("a", -0) === "a0");
            check(Object.is(rem(-0),-0) && Object.is(rem(-8),-0) && rem(-9) === -1);
            check(rem(10.25) === 2.25 && rem(4294967297) === 1 && rem("13") === 5);
            check(isNaN(rem(NaN)) && isNaN(rem(Infinity)));
            checkEval("ok", "ok");
            

;__ce.end(undefined);
