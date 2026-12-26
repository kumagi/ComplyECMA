/*---
description: jint ObjectSpreadShapeTests::AssignOntoNonEmptyAndFrozenTargetsIsUnchanged
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(function () {
    var t = { x: 0 };
    var r = Object.assign(t, { a: 1 });
    return JSON.stringify({ same: r === t, keys: Object.keys(t), a: t.a });
})()
;
checkEval((function () {
    try { Object.assign(Object.freeze({ z: 1 }), { a: 2 }); return 'no-throw'; }
    catch (e) { return e instanceof TypeError ? 'TypeError' : 'other'; }
})(), "TypeError");
checkEval((function () {
    try { Object.assign(Object.freeze({}), { a: 2 }); return 'no-throw'; }
    catch (e) { return e instanceof TypeError ? 'TypeError' : 'other'; }
})(), "TypeError");

;__ce.end(undefined);
