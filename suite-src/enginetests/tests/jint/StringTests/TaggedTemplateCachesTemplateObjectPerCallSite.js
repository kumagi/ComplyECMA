/*---
description: jint StringTests::TaggedTemplateCachesTemplateObjectPerCallSite
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var seen = [];
function tag(strings, v) { seen.push(strings); return strings[0] + v + strings[1]; }
function run(v) { return tag`a ${v}\n`; }
var r1 = run(1);
var r2 = run(2);
checkEval(JSON.stringify({
    r1: r1,
    r2: r2,
    sameIdentity: seen[0] === seen[1],
    frozen: Object.isFrozen(seen[0]) && Object.isFrozen(seen[0].raw),
    cooked: seen[0][1] === '\n',
    raw: seen[0].raw[1] === '\\n',
    distinctSites: (function () { tag`x${0}`; tag`x${0}`; return seen[seen.length - 2] !== seen[seen.length - 1]; })()
}), "{\"r1\":\"a 1\\n\",\"r2\":\"a 2\\n\",\"sameIdentity\":true,\"frozen\":true,\"cooked\":true,\"raw\":true,\"distinctSites\":true}");

;__ce.end(undefined);
