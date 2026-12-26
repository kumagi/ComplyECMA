/*---
description: echojs regexp1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var re = new RegExp("hi");

console.log(re.test("hi there"));
console.log(re.test("ih there"));
console.log(re.test("there there, hi"));

console.log(re);
console.log(re.toString());

re = /hi/;

console.log(re.test("hi there"));
console.log(re.test("ih there"));
console.log(re.test("there there, hi"));

console.log(re);
console.log(re.toString());

;__ce.end("true\nfalse\ntrue\n/hi/\n/hi/\ntrue\nfalse\ntrue\n/hi/\n/hi/\n");
