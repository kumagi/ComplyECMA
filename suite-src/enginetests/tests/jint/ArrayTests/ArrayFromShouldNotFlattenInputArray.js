/*---
description: jint ArrayTests::ArrayFromShouldNotFlattenInputArray
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[...['a', 'b']].join(';')
;
checkEval([...['a', 'b'].entries()].join(';'), "0,a;1,b");
checkEval(Array.from(['c', 'd'].entries()).join(';'), "0,c;1,d");
checkEval(Array.from([[0, 'e'],[1, 'f']]).join(';'), "0,e;1,f");

;__ce.end(undefined);
