/*---
description: jint CatchBindingTests::CatchBlockWithLexicalDeclarationWorks
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("try { throw 'x'; } catch (e) { let y = e + '!'; y; }"), "x!");

;__ce.end(undefined);
