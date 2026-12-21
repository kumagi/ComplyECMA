/*---
description: lumen tests::arraylike_huge_length
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Array.prototype.indexOf.call({0:0,length:Infinity},0)
;
checkEval(Array.prototype.includes.call({0:5,length:Infinity},5), "true");
checkEval(Array.prototype.some.call({0:1,length:Infinity},x=>x===1), "true");
checkEval(Array.prototype.every.call({0:1,length:Infinity},x=>x!==1), "false");
checkEval(Array.prototype.find.call({0:7,length:Infinity},x=>x===7), "7");
checkEval([1,2,3].indexOf(2), "1");
checkEval([1,2,3].includes(3), "true");

;__ce.end(undefined);
