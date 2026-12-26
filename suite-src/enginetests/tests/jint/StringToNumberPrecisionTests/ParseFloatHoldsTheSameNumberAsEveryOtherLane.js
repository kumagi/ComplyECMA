/*---
description: jint StringToNumberPrecisionTests::ParseFloatHoldsTheSameNumberAsEveryOtherLane
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((parseFloat('1995089590579635589') === Number('1995089590579635589'))
&& (parseFloat('1995089590579635589') === JSON.parse('1995089590579635589'))
&& (parseFloat('1995089590579635589') === 1995089590579635589)
&& (parseFloat('1995089590579635589') === 1995089590579635712), "true");

;__ce.end(undefined);
