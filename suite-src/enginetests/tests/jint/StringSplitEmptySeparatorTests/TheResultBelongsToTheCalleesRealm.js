/*---
description: jint StringSplitEmptySeparatorTests::TheResultBelongsToTheCalleesRealm
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var other = $262.createRealm().global;
var r = other.String.prototype.split.call('abc', '');
checkEval([r instanceof other.Array, r instanceof Array, r.length].join('|'), "true|false|3");

;__ce.end(undefined);
