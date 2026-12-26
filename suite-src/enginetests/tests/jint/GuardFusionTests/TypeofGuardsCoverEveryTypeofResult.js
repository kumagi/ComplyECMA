/*---
description: jint GuardFusionTests::TypeofGuardsCoverEveryTypeofResult
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([
    typeof undefined === 'undefined',
    typeof null === 'object',
    typeof true === 'boolean',
    typeof 1 === 'number',
    typeof 1n === 'bigint',
    typeof 'x' === 'string',
    typeof Symbol() === 'symbol',
    typeof (function () {}) === 'function',
    typeof {} === 'object',
    'string' === typeof 'x',
    typeof 'x' !== 'number'
].join(','), "true,true,true,true,true,true,true,true,true,true,true");

;__ce.end(undefined);
