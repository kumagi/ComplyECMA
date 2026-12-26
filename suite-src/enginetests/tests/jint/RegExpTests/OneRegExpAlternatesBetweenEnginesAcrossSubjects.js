/*---
description: jint RegExpTests::OneRegExpAlternatesBetweenEnginesAcrossSubjects
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var kelvin = String.fromCharCode(0x212A);
var re = /[a-z]/i;
var answers = [re.test('Q'), re.test(kelvin), re.test('Q'), re.test(kelvin), re.test('4')];
re.compile('[0-9]', 'i');
answers.push(re.test(kelvin), re.test('4'), re.test('Q'));
checkEval(JSON.stringify(answers), "[true,false,true,false,false,false,true,false]");

;__ce.end(undefined);
