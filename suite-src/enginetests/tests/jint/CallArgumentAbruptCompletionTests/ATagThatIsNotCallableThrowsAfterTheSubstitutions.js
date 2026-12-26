/*---
description: jint CallArgumentAbruptCompletionTests::ATagThatIsNotCallableThrowsAfterTheSubstitutions
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var tag;
var log = [];
try {
  tag`${log.push("substitution")}`;
} catch (e) {
  log.push(e.name);
}
try {
  tag`${(() => { throw new RangeError("from the substitution"); })()}`;
} catch (e) {
  log.push(e.name);
}
checkEval(log.join(), "substitution,TypeError,RangeError");

;__ce.end(undefined);
