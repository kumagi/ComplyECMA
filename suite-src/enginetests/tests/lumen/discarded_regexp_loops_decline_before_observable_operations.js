/*---
description: lumen discarded_regexp_loops_decline_before_observable_operations
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function exercise() {
            var data = ['aa', 'aa', 'aa'], re = /a/g, other = /b/g, log = [];
            function loop() {
                for (var j = 0; j < 3; j++) {
                    re.exec(data[j]);
                    data[j].replace(other, '');
                }
            }
            for (var n = 0; n < 30; n++) loop();
            other = re;
            loop();
            log.push(re.lastIndex);
            other = /b/g;
            Object.defineProperty(data, 2, {get() { log.push(re.lastIndex); return 'ab'; }});
            loop();
            data = ['aa', 'aa', 'aa'];
            other[Symbol.replace] = function(s) { log.push(s, re.lastIndex); };
            loop();
            other = /b/g;
            re.lastIndex = {valueOf() {log.push('index'); return 1;}};
            loop();
            return log.join('|');
        }
        checkEval(exercise(), "0|2|0|aa|1|aa|2|aa|0|index");
        

;__ce.end(undefined);
