/*---
description: jint JsonTests::ReviverCanMutateAndDeleteParsedObjectProperties
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = JSON.parse('{"keep":1,"double":2,"drop":3}', function (k, v) {
    if (k === 'drop') return undefined;
    if (k === 'double') return v * 2;
    return v;
});
checkEval(o.keep === 1 && o.double === 4 && !('drop' in o)
    && JSON.stringify(Object.keys(o)) === '["keep","double"]', "true");

;__ce.end(undefined);
