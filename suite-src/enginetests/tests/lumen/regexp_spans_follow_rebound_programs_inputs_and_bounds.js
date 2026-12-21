/*---
description: lumen regexp_spans_follow_rebound_programs_inputs_and_bounds
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function exercise() {
            var data = ['a1a2', 'b3b4', 'none'], re = /a(\d)/g, out = [];
            function scan(n) {
                for (var j = 0; j < n; j++) {
                    data[j].replace(re, '');
                }
                out.push(j, re.lastIndex, RegExp.input, RegExp.lastMatch, RegExp.$1);
            }
            for (var k = 0; k < 12; k++) {
                /seed/.exec('seed');
                scan(3);
                re = /b(\d)/;
                scan(1);
                scan(3);
                re = /b(\d)/g;
                re.lastIndex = 15;
                scan(2);
                data[1] = 'b' + k + 'b7';
                scan(3);
                re = /a(\d)/g;
            }
            return out.join('|');
        }
        checkEval(exercise(), "3|0|a1a2|a2|2|1|0|a1a2|a2|2|3|0|b3b4|b3|3|2|0|b3b4|b4|4|3|0|b0b7|b7|7|3|0|a1a2|a2|2|1|0|a1a2|a2|2|3|0|b0b7|b0|0|2|0|b0b7|b7|7|3|0|b1b7|b7|7|3|0|a1a2|a2|2|1|0|a1a2|a2|2|3|0|b1b7|b1|1|2|0|b1b7|b7|7|3|0|b2b7|b7|7|3|0|a1a2|a2|2|1|0|a1a2|a2|2|3|0|b2b7|b2|2|2|0|b2b7|b7|7|3|0|b3b7|b7|7|3|0|a1a2|a2|2|1|0|a1a2|a2|2|3|0|b3b7|b3|3|2|0|b3b7|b7|7|3|0|b4b7|b7|7|3|0|a1a2|a2|2|1|0|a1a2|a2|2|3|0|b4b7|b4|4|2|0|b4b7|b7|7|3|0|b5b7|b7|7|3|0|a1a2|a2|2|1|0|a1a2|a2|2|3|0|b5b7|b5|5|2|0|b5b7|b7|7|3|0|b6b7|b7|7|3|0|a1a2|a2|2|1|0|a1a2|a2|2|3|0|b6b7|b6|6|2|0|b6b7|b7|7|3|0|b7b7|b7|7|3|0|a1a2|a2|2|1|0|a1a2|a2|2|3|0|b7b7|b7|7|2|0|b7b7|b7|7|3|0|b8b7|b7|7|3|0|a1a2|a2|2|1|0|a1a2|a2|2|3|0|b8b7|b8|8|2|0|b8b7|b7|7|3|0|b9b7|b7|7|3|0|a1a2|a2|2|1|0|a1a2|a2|2|3|0|b9b7|b9|9|2|0|b9b7|b7|7|3|0|b10b7|b7|7|3|0|a1a2|a2|2|1|0|a1a2|a2|2|3|0|b10b7|b1|1|2|0|b10b7|b7|7|3|0|b11b7|b7|7");
        

;__ce.end(undefined);
