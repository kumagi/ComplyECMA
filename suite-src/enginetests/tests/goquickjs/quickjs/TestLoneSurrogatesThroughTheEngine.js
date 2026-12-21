/*---
description: go-quickjs TestLoneSurrogatesThroughTheEngine
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"\uD83D".length
;
checkEval("\uD83D".charCodeAt(0), "55357");
checkEval(String.fromCharCode(0xD83D).length, "1");
checkEval(String.fromCharCode(0xD83D).charCodeAt(0), "55357");
checkEval("😀".length, "2");
checkEval("😀".codePointAt(0), "128512");
checkEval([..."😀"].length, "1");
checkEval(("😀"[0] + "😀"[1]).codePointAt(0), "128512");
checkEval("😀"[0].charCodeAt(0), "55357");
checkEval("😀"[1].charCodeAt(0), "56832");
checkEval("\uD83D".isWellFormed(), "false");
checkEval("😀".isWellFormed(), "true");
checkEval("\uD83D".toWellFormed().charCodeAt(0), "65533");
checkEval("\uD83D" === "\uD83D", "true");
checkEval("\uD83D" === "\uDE00", "false");
checkEval(("a" + "\uD83D" + "b").length, "3");
checkEval(("a" + "\uD83D" + "b").charCodeAt(1), "55357");

;__ce.end(undefined);
