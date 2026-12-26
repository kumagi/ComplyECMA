/*---
description: jint IntlTests::NumberFormat_OnlyAStringIsBoundedByTheLargestNumber
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var bound = 2n ** 1024n - 2n ** 970n;
    var nf = new Intl.NumberFormat('en-US', { useGrouping: false });
    return nf.format(bound) === String(bound) && nf.format(String(bound - 1n)) === String(bound - 1n);
})(), "true");

;__ce.end(undefined);
