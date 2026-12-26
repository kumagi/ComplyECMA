/*---
description: jint IteratorHelpersTests::JoinConcatenatesUsingSeparator
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* gen() { yield 'a'; yield 'b'; }
checkEval(JSON.stringify([
    [].values().join(),
    ['one'].values().join(),
    ['one', 'two', 'three'].values().join(),
    ['one', 'two', 'three'].values().join('&&'),
    ['one', 'two', 'three'].values().join(''),
    gen().join('-'),
    [1, 2, 3, 4, 5].values().drop(1).take(3).map(x => x * 10).join('/')
]), "[\"\",\"one\",\"one,two,three\",\"one&&two&&three\",\"onetwothree\",\"a-b\",\"20/30/40\"]");

;__ce.end(undefined);
