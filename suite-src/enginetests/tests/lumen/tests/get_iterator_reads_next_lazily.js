/*---
description: lumen tests::get_iterator_reads_next_lazily
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var it={};var o={[Symbol.iterator](){return it}};var x=([]=o,'ok');x
;
var it={};var o={[Symbol.iterator](){return it}};var n='none';try{var[a]=o}catch(e){n=e.constructor.name}checkEval(n, "TypeError");

;__ce.end(undefined);
