/*---
description: go-quickjs TestSurrogateHalvesMeetingAtAJoin
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
("\uD83D" + "\uDE00") === "\uD83D\uDE00"
;
checkEval(["\uD83D", "\uDE00"].join("") === "😀", "true");
checkEval(["\uD83D", "\uDE00"].join("").length, "2");
checkEval([["\uD83D"], ["\uDE00"]].flat().join("") === "😀", "true");
checkEval("\uD83D".concat("\uDE00") === "😀", "true");
checkEval(("\uD83D").padEnd(2, "\uDE00") === "😀", "true");
checkEval(String.fromCharCode(0xD83D, 0xDE00) === "😀", "true");
checkEval(`${"\uD83D"}${"\uDE00"}` === "😀", "true");
checkEval("\uD83D".replace(/$/, "\uDE00") === "😀", "true");
checkEval("X".replace("X", "\uD83D") + "\uDE00" === "😀", "true");
checkEval("\uD83D-".replace("-", "\uDE00") === "😀", "true");
checkEval("a-b".replace("-", "\uD83D") + "\uDE00" === "a\uD83Db\uDE00", "true");
checkEval(String.raw({raw: ["\uD83D", ""]}, "\uDE00") === "😀", "true");
checkEval("😀".split("").join("") === "😀", "true");
checkEval("😀".match(/./g).join("") === "😀", "true");
checkEval(JSON.parse('"\\uD83D\\uDE00"') === "😀", "true");
checkEval(["\uD83D", "x"].join("").charCodeAt(0).toString(16), "d83d");
checkEval(["\uDE00", "\uD83D"].join("").length, "2");
checkEval(["\uDE00", "\uD83D"].join("").charCodeAt(0).toString(16), "de00");
checkEval("\uD83D".toUpperCase().charCodeAt(0).toString(16), "d83d");
checkEval("\uD83D".toUpperCase().length, "1");
checkEval("\uD83D".toLowerCase().charCodeAt(0).toString(16), "d83d");
checkEval("a\uD800b".toUpperCase().charCodeAt(1).toString(16), "d800");
checkEval("a\uD800b".toUpperCase().length, "3");
checkEval("😀".toUpperCase() === "😀", "true");
checkEval("😀".split("\uD83D").length, "2");
checkEval("😀".split("\uD83D")[1].charCodeAt(0).toString(16), "de00");
checkEval("😀".search("\uDE00"), "1");
checkEval(new RegExp("\uDE00").test("😀"), "true");
checkEval(new RegExp("\uD83D").test("😀"), "true");
checkEval("😀".indexOf("\uD83D"), "0");
checkEval("😀".replace("\uD83D", "x").charCodeAt(1).toString(16), "de00");

;__ce.end(undefined);
