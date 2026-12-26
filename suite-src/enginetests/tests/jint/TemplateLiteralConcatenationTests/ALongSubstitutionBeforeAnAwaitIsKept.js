/*---
description: jint TemplateLiteralConcatenationTests::ALongSubstitutionBeforeAnAwaitIsKept
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("(async () => {\n    var big = 'q'.repeat(700);\n    var i = 0;\n    var s = `<${big}|${++i}|${await Promise.resolve('mid')}|${big}|${++i}>`;\n    return s === '<' + big + '|1|mid|' + big + '|2>' && i === 2 ? 'ok' : 'bad: ' + s.length + ' ' + i;\n})()").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "ok");

;__ce.end(undefined, $DONE);
