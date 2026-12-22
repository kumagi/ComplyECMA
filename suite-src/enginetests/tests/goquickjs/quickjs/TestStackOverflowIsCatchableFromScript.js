/*---
description: go-quickjs TestStackOverflowIsCatchableFromScript
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n\t\tfunction f() { return f(); }\n\t\ttry { f(); \"not reached\" } catch (e) { \"caught\" }"), "caught");

;__ce.end(undefined);
