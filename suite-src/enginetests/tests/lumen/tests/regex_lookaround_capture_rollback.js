/*---
description: lumen tests::regex_lookaround_capture_rollback
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/(?=(a))b|a/.exec('a')[1] === undefined
;
checkEval(/(?<=(a))b|c/.exec('ac')[1] === undefined, "true");
checkEval(/(?=(a))\1/.exec('a')[1], "a");

;__ce.end(undefined);
