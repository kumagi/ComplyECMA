/*---
description: jint GeneratorTests::Sending
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
  var sent;
  function * generator() {
    sent = [yield 5, yield 6];
  };
  var iterator = generator();
  iterator.next();
  iterator.next("foo");
  iterator.next("bar");
;
checkEval(sent[0], "foo");
checkEval(sent[1], "bar");

;__ce.end(undefined);
