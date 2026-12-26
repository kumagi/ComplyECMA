/*---
description: jint StringTests::ReplaceAllRunsTheSameSubstitutionClamps
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function lying(match, index) {
    var re = /x/g;
    var served = false;
    re.exec = function () {
        if (served) { return null; }
        served = true;
        return { 0: match, length: 1, index: index };
    };
    return re;
}
;
checkEval('abc'.replaceAll(lying('1234567', 0), "$'"), "");
checkEval('abc'.replaceAll(lying('x', 3), "[$']"), "abc[]");
checkEval('abc'.replaceAll(lying('x', 1e300), "[$`]"), "abc[abc]");
checkEval('abc'.replaceAll(lying('x', -5), "[$`|$']"), "[|bc]bc");

;__ce.end(undefined);
