/*---
description: go-quickjs TestLocaleFinalSigma
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const cps = (s) => [...s].map(c => c.codePointAt(0).toString(16)).join(" ");
		checkEval(["tr", "az", "lt", "en"].map(l => cps("ΟΔΟΣ".toLocaleLowerCase(l)) + "/" + cps("IİΣ".toLocaleLowerCase(l))).join(" | "), "3bf 3b4 3bf 3c2/131 69 3c2 | 3bf 3b4 3bf 3c2/131 69 3c2 | 3bf 3b4 3bf 3c2/69 69 307 3c2 | 3bf 3b4 3bf 3c2/69 69 307 3c2");

;__ce.end(undefined);
