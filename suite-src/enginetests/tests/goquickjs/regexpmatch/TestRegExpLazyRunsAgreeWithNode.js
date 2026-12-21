/*---
description: go-quickjs TestRegExpLazyRunsAgreeWithNode
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r = [], html = "<p>one</p><b>two</b> <i></i>"
	r.push(html.match(/<(.+?)>/g).join(), html.replace(/<[^>]*?>/g, ""), JSON.stringify(/<(\w+?)>(.*?)<\/\1>/.exec(html)))
	r.push('say "hi" and "bye"'.match(/"(.*?)"/g).join("|"), "aaa".match(/a+?/)[0], "aaa".match(/a*?/)[0].length, "aaab".match(/a*?b/)[0])
	r.push("x1y2z".replace(/.*?(\d)/g, "[$1]"), "abc".split(/.*?/).join(), [..."a,b,,c".matchAll(/(.*?),/g)].map(m => m[1]).join("."))
	var y = /.+?;/y; y.lastIndex = 2
	r.push(y.exec("a;bc;d;")?.[0], y.lastIndex, /^(.+?)(\d*)$/.exec("abc123").slice(1).join())
	r.push("😀a😀b".match(/.+?b/u)[0], "😀😀x".match(/(.*?)x/u)[1].length, "a😀😀".match(/a.+?$/u)[0].length, "😀😀".match(/.+?/gu).length)
	r.push("日本語テキスト".match(/\p{L}+?ト/u)[0], "x😀y".replace(/.*?(?=y)/u, "_"), "ab😀".match(/[^😀]+?😀/u)[0])
	checkEval(r.join("|"), "<p>,</p>,<b>,</b>,<i>,</i>|onetwo |[\"<p>one</p>\",\"p\",\"one\"]|\"hi\"|\"bye\"|a|0|aaab|[1][2]z|a,b,c|a.b.|bc;|5|abc,123|\ud83d\ude00a\ud83d\ude00b|4|5|2|日本語テキスト|_y|ab\ud83d\ude00");

;__ce.end(undefined);
