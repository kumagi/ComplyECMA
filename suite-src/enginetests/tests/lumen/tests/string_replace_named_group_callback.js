/*---
description: lumen tests::string_replace_named_group_callback
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval('2020-06'.replace(/(?<y>\d+)-(?<m>\d+)/, (m,y,mo,off,s,g)=>g.m+'/'+g.y), "06/2020");

;__ce.end(undefined);
