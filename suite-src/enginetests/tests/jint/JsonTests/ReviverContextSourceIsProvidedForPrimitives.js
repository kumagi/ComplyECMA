/*---
description: jint JsonTests::ReviverContextSourceIsProvidedForPrimitives
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var sources = {};
JSON.parse('{"a":1,"b":"x"}', function (k, v, context) {
    if (context && typeof context.source === 'string') sources[k] = context.source;
    return v;
});
checkEval(sources.a === '1' && sources.b === '"x"', "true");

;__ce.end(undefined);
