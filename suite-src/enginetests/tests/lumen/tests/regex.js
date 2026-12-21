/*---
description: lumen tests::regex
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/abc/.test('xabcy')
;
checkEval(/^abc$/.test('abc'), "true");
checkEval(/\d+/.exec('a123b')[0], "123");
checkEval(/(\w)(\w)/.exec('hi')[2], "i");
checkEval(/a/gi.flags, "gi");
checkEval(/[a-c]+/.exec('xxbcaxx')[0], "bca");
checkEval('a1b2c3'.match(/\d/g).join(','), "1,2,3");
checkEval('hello world'.replace(/o/g, '0'), "hell0 w0rld");
checkEval('2023-06-15'.replace(/(\d+)-(\d+)-(\d+)/, '$3/$2/$1'), "15/06/2023");
checkEval('a,b;c'.split(/[,;]/).join('|'), "a|b|c");
checkEval('foobar'.search(/bar/), "3");
checkEval(/colou?r/.test('color') && /colou?r/.test('colour'), "true");
checkEval(/a(?=b)/.test('ab'), "true");
checkEval(/a(?!b)/.test('ac'), "true");
checkEval('aaa'.replace(/a/g, x=>x.toUpperCase()), "AAA");
checkEval(/(ab)+/.exec('ababab')[0], "ababab");
checkEval(/\bword\b/.test('a word here'), "true");
checkEval(new RegExp('\\d{2,3}').exec('12345')[0], "123");

;__ce.end(undefined);
