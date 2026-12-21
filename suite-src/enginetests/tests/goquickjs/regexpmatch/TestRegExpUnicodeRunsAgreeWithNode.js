/*---
description: go-quickjs TestRegExpUnicodeRunsAgreeWithNode
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify([
	  "a😀b😀c".match(/.*😀/u)[0], "a😀b😀c".match(/.+?😀/u)[0], "😀😀x".match(/\p{Emoji_Presentation}+/u)[0],
	  "a😀b".match(/.*\uDE00/u), "a😀b".match(/.*\uDE00/)[0].length, "日本語テキスト abc".match(/\p{L}+/gu),
	  "x\uD83Dy".match(/[^x]+/u)[0].length, "😀😀😀".replace(/.+(😀)/u, "[$1]"), "ab😀cd".split(/\P{L}*/u),
	  "a😀😀b".match(/(\S+)\S/u).slice(), /^.+$/u.test("😀\uD800"), "naïve café".match(/\w+/gu),
	  "😀a".search(/[^😀]*a/u), [..."x😀😀y".matchAll(/\S*?😀/gu)].map(m => m.index),
	  "😀😀".match(/[😀]*/v)[0].length, "ab😀😀".match(/\p{L}*[\u{1F600}]+$/v)[0],
	  (function () { var re = /\S+/uy; re.lastIndex = 2; var m = re.exec("😀😀 x"); return [m[0].length, re.lastIndex] })(),
	  (function () { var re = /.+/gu; re.lastIndex = 1; var m = re.exec("😀z"); return [m.index, m[0].length, re.lastIndex] })(),
	]), "[\"a\ud83d\ude00b\ud83d\ude00\",\"a\ud83d\ude00\",\"\ud83d\ude00\ud83d\ude00\",null,3,[\"日本語テキスト\",\"abc\"],2,\"[\ud83d\ude00]\",[\"a\",\"b\",\"c\",\"d\"],[\"a\ud83d\ude00\ud83d\ude00b\",\"a\ud83d\ude00\ud83d\ude00\"],true,[\"na\",\"ve\",\"caf\"],2,[0,3],4,\"ab\ud83d\ude00\ud83d\ude00\",[2,4],[0,3,3]]");

;__ce.end(undefined);
