/*---
description: jint GuardFusionTests::UndefinedAndNullGuardsMatchGenericSemantics
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var u; var n = null; var s = 'x'; var zero = 0; var empty = '';
checkEval([
    u === undefined, undefined === u, u !== undefined,
    n === null, null === n, n !== null,
    s === undefined, zero === null, empty === undefined,
    n === undefined, u === null
].join(','), "true,true,false,true,true,false,false,false,false,false,false");

;__ce.end(undefined);
