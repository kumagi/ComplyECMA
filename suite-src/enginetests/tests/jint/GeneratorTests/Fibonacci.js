/*---
description: jint GeneratorTests::Fibonacci
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
    function* fibonacci() {
      let current = 0;
      let next = 1;
      while (true) {
        const reset = yield current;
        [current, next] = [next, next + current];
        if (reset) {
          current = 0;
          next = 1;
        }
      }
    }
    
    const sequence = fibonacci();
;
checkEval(sequence.next().value, "0");
checkEval(sequence.next().value, "1");
checkEval(sequence.next().value, "1");
checkEval(sequence.next().value, "2");
checkEval(sequence.next().value, "3");
checkEval(sequence.next().value, "5");
checkEval(sequence.next().value, "8");
checkEval(sequence.next(true).value, "0");
checkEval(sequence.next().value, "1");
checkEval(sequence.next().value, "1");
checkEval(sequence.next().value, "2");

;__ce.end(undefined);
