/*---
description: brimstone regression/000029.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

assert.compareArray(/(a?(b)*?)*/.exec('ab'), ['ab', 'b', 'b']);
assert.compareArray(/(a?b*?)*/.exec('ab'), ['ab', 'b']);
assert.compareArray(/(a{0,2}(\w*)*?)*/.exec('ab'), ['ab', 'b', 'b']);
assert.compareArray(/(b{0,2}([a-c]*?)*?){2,}/.exec('aabbcc'), ['aabbcc', 'c', 'c']);