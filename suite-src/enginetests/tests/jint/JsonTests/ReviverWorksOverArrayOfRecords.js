/*---
description: jint JsonTests::ReviverWorksOverArrayOfRecords
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = JSON.parse('[{"id":1,"v":10},{"id":2,"v":20},{"id":3,"v":30}]', function (k, v) {
    return typeof v === 'number' && k === 'v' ? v + 1 : v;
});
checkEval(a.length === 3 && a[0].v === 11 && a[1].v === 21 && a[2].v === 31
    && a[0].id === 1 && a[2].id === 3, "true");

;__ce.end(undefined);
