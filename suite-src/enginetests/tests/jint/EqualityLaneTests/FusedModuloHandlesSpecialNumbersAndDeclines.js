/*---
description: jint EqualityLaneTests::FusedModuloHandlesSpecialNumbersAndDeclines
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var nan = NaN, five = 5, str = '4';
    return [
        nan % 2 == 0, nan % 2 != 0,
        five % 0 == 0, five % 0 != 0,
        five % Infinity == 5,
        str % 2 == 0
    ].join(',');
})(), "false,true,false,true,true,true");

;__ce.end(undefined);
