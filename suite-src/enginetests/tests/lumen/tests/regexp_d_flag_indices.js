/*---
description: lumen tests::regexp_d_flag_indices
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/b/d.exec('abc').indices[0].join(',')
;
checkEval('has indices: '+/x/d.hasIndices, "has indices: true");
var m=/(?<a>b)(?<c>d)/d.exec('abd'); checkEval(m.indices.groups.c.join(','), "2,3");
checkEval(typeof /(a)|(b)/d.exec('b').indices[1], "undefined");

;__ce.end(undefined);
