/*---
description: go-quickjs TestRegExpRepeatedUseKeepsWorking
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var re = /(\w+)@(\w+)\.com/
		var s = "write to someone@example.com today"
		var n = 0
		for (var i = 0; i < 20000; i++) n += re.exec(s)[1].length
		checkEval(n, "140000");
	

;__ce.end(undefined);
