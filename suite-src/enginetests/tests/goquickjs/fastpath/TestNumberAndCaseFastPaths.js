/*---
description: go-quickjs TestNumberAndCaseFastPaths
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([0, -0, 7, -7, 42, 2**31, -(2**31) - 1, 2**53 - 1, -(2**53 - 1), 2**53, -(2**53), 2**53 + 2,
		   2**60, 1e20, 1e21, 123456789012345680000, 0.1, -1.5, 1e-7, 2**-1074]
		   .map(String).join(), "0,0,7,-7,42,2147483648,-2147483649,9007199254740991,-9007199254740991,9007199254740992,-9007199254740992,9007199254740994,1152921504606847000,100000000000000000000,1e+21,123456789012345680000,0.1,-1.5,1e-7,5e-324");
});

testCase(2, function () {
var s = "Hello, World 123!";
		  checkEval([s.toUpperCase(), s.toLowerCase(), "abc".toLowerCase() === "abc", "".toUpperCase(),
		   "@[\x60{".toUpperCase(), "@[\x60{".toLowerCase(), "straße".toUpperCase(), "ΑΣ".toLowerCase(),
		   "i\u0307".toUpperCase() === "I\u0307"].join("|"), "HELLO, WORLD 123!|hello, world 123!|true||@[`{|@[`{|STRASSE|ας|true");
});

;__ce.end(undefined);
