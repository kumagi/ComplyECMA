/*---
description: lumen discarded_regexp_loops_order_stateful_and_independent_matches
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function exercise() {
            var re = /(x)/g, data = ['x', 'x', 'x'], out = [];
            function loop() {
                for (var j = 0; j < 3; j++) {
                    /(a)/.exec(data[j]);
                    re.exec(data[j]);
                    data[j].replace(/(b)/g, '');
                }
            }
            for (var n = 0; n < 40; n++) {
                data[2] = ['ax', 'ab', 'x', 'xb', 'z'][n % 5];
                loop();
                out.push(re.lastIndex, RegExp.input, RegExp.$1);
            }
            return out.join('|');
        }
        checkEval(exercise(), "2|ax|x|0|ab|b|1|x|x|0|xb|b|0|x|x|2|ax|x|0|ab|b|1|x|x|0|xb|b|0|x|x|2|ax|x|0|ab|b|1|x|x|0|xb|b|0|x|x|2|ax|x|0|ab|b|1|x|x|0|xb|b|0|x|x|2|ax|x|0|ab|b|1|x|x|0|xb|b|0|x|x|2|ax|x|0|ab|b|1|x|x|0|xb|b|0|x|x|2|ax|x|0|ab|b|1|x|x|0|xb|b|0|x|x|2|ax|x|0|ab|b|1|x|x|0|xb|b|0|x|x");
        

;__ce.end(undefined);
