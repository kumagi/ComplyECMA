/*---
description: jint JsonTests::CanParseNestedObjectsWithSharedAndDistinctLayouts
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = JSON.parse('{"outer":{"inner":{"x":1,"y":2},"z":3},"w":{"x":4,"y":5}}');
checkEval(o.outer.inner.x === 1 && o.outer.inner.y === 2 && o.outer.z === 3
    && o.w.x === 4 && o.w.y === 5
    && JSON.stringify(Object.keys(o)) === '["outer","w"]'
    && JSON.stringify(Object.keys(o.outer)) === '["inner","z"]', "true");

;__ce.end(undefined);
