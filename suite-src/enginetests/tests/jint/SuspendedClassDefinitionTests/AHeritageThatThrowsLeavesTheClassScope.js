/*---
description: jint SuspendedClassDefinitionTests::AHeritageThatThrowsLeavesTheClassScope
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
let K = 'outer';
try { (class K extends (() => { throw new Error('no'); })() {}); } catch (e) { log.push('caught ' + e.message + ' ' + K); }
checkEval(log.join(','), "caught no outer");

;__ce.end(undefined);
