/*---
description: jint StringTests::SplitOnAnEmptyRegExpCallsItsSpeciesConstructor
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var pattern = /(?:)/;
var constructed = 0;
pattern.constructor = {
    [Symbol.species]: function () {
        constructed++;
        return /b/y;
    }
};
var pieces = 'ab'.split(pattern);
checkEval(JSON.stringify([constructed, pieces]), "[1,[\"a\",\"\"]]");

;__ce.end(undefined);
