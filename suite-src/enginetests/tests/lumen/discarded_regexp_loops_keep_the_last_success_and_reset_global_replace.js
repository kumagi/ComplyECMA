/*---
description: lumen discarded_regexp_loops_keep_the_last_success_and_reset_global_replace
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function exercise() {
            var data = ['x', 'a1,a2', 'zz', 'no'], re = /a(\d)/g, sep = /(,)/;
            function loop() {
                for (var j = 0; j < 4; j++) {
                    data[j].split(sep);
                    data[j].replace(re, '$1');
                    /v(\d)/.exec(data[j]);
                    data[j].match(/q/g);
                }
                return j;
            }
            var out = [];
            for (var round = 0; round < 30; round++) {
                re.lastIndex = 8;
                out.push(loop(), re.lastIndex, RegExp.input, RegExp.lastMatch, RegExp.$1);
            }
            data[1] = 'none';
            out.push(loop(), RegExp.input, RegExp.lastMatch, RegExp.$1);
            data[3] = 'z,z';
            out.push(loop(), RegExp.input, RegExp.lastMatch, RegExp.$1);
            return out.join('|');
        }
        checkEval(exercise(), "4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|0|a1,a2|a2|2|4|a1,a2|a2|2|4|z,z|,|,");
        

;__ce.end(undefined);
