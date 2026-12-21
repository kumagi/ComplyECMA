/*---
description: go-quickjs TestStringAssignedSum
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
		let s = "a".repeat(70), saved
		for (let i = 0; i < 100; i++) {
			s = s + "x"
			if (i === 49) saved = s
		}
		let before = s
		s = s + (s = "other", "!")
		return saved === "a".repeat(70) + "x".repeat(50) &&
			before === "a".repeat(70) + "x".repeat(100) && s === before + "!"
	})(), "true");

;__ce.end(undefined);
