/*---
description: lumen regexp_loop_with_runtime_bound_and_string_method_override
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function exercise() {
            var data = ['a', 'b', 'aa'], re = /(a)/g, calls = 0;
            function run(n) {
                for (var j = 0; j < n; j++) {
                    data[j].replace(re, 'x');
                    /b/.exec(data[j]);
                }
                return [j, RegExp.input, re.lastIndex].join(',');
            }
            var out = [run(1), run(0), run(3), run(1.5)];
            var original = String.prototype.replace;
            String.prototype.replace = function() { calls++; return ''; };
            out.push(run(2), calls);
            String.prototype.replace = original;
            return out.join('|');
        }
        checkEval(exercise(), "1,a,0|0,a,0|3,aa,0|2,b,0|2,b,0|2");
        

;__ce.end(undefined);
