/*---
description: jint EqualityLaneTests::SlotNumberEqualityMatchesSpecForSpecialValues
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var nan = NaN, pz = 0, nz = -0, one = 1;
    return [
        nan === nan, nan !== nan, nan == nan, nan != nan,
        pz === nz, pz == nz, pz !== nz,
        one === 1, one == 1, one !== 1, one != 1
    ].join(',');
})(), "false,true,false,true,true,true,false,true,true,false,false");

;__ce.end(undefined);
