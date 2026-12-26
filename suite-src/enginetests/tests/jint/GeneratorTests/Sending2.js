/*---
description: jint GeneratorTests::Sending2
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* counter(value) {
  while (true) {
    const step = yield value++;

    if (step) {
      value += step;
    }
  }
}

const generatorFunc = counter(0);
;
checkEval(generatorFunc.next().value, "0");
checkEval(generatorFunc.next().value, "1");
checkEval(generatorFunc.next().value, "2");
checkEval(generatorFunc.next().value, "3");
checkEval(generatorFunc.next(10).value, "14");
checkEval(generatorFunc.next().value, "15");
checkEval(generatorFunc.next(10).value, "26");

;__ce.end(undefined);
