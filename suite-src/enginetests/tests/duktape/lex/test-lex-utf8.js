/*---
description: duk lex/test-lex-utf8.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Lexer UTF-8 support.
 */

/*===
äö
变量
1 number
2 number
3 number
hello world!
===*/

// These chars are in UTF-8 format in the source file.
print('äö');
print('变量');

// Note: smjs fails the tests below (Rhino does not).

$äöå = 1;
print($äöå, typeof $äöå);

äöå = 2;
print(äöå, typeof äöå);

my_变量 = 3;
print(my_变量, typeof my_变量);

obj = {};
obj.变量1 = 'hello';
print(obj.变量1, 'world!');


;__ce.end("\u00e4\u00f6\n\u53d8\u91cf\n1 number\n2 number\n3 number\nhello world!\n");
