/*---
description: echojs arguments5.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var __slice = [].slice;

var foo = function () {
    var args, n;
    (n = arguments[0]), (args = 2 <= arguments.length ? __slice.call(arguments, 1) : []);

    console.log(n);
    console.log(args.length);
};

foo(1);
foo(1, 2);
foo(1, 2, 3, 4);

;__ce.end("1\n0\n1\n1\n1\n3\n");
