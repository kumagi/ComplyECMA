/*---
description: go-quickjs TestRegExpLegacyStatics
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([RegExp.$1, RegExp.lastMatch, RegExp.input].join("|"), "||");
});

testCase(1, function () {
/(a)(b)?(c)/.exec("xacz"); checkEval([RegExp.$1, RegExp.$2, RegExp.$3, RegExp.$4, RegExp.lastMatch, RegExp["$&"],
		   RegExp.lastParen, RegExp.leftContext, RegExp["$'"], RegExp.input, RegExp.$_].join("|"), "a||c||ac|ac|c|x|z|xacz|xacz");
});

testCase(2, function () {
"hello world".replace(/o (w)/, "_"); checkEval([RegExp.$1, RegExp.leftContext].join(), "w,hell");
});

testCase(3, function () {
RegExp.input = 5; checkEval([RegExp.input, typeof RegExp.$_].join(), "5,string");
});

testCase(4, function () {
/b(c)/.exec("abcd"); RegExp.input = "wxyz"; RegExp.$_ = "set";
		  checkEval([RegExp.input, RegExp.$1, RegExp.lastMatch, RegExp.lastParen, RegExp.leftContext,
		   RegExp.rightContext, RegExp["$&"], RegExp["$+"], RegExp["$`"], RegExp["$'"]].join("/"), "set/c/bc/c/a/d/bc/c/a/d");
});

testCase(5, function () {
var r = []
		  function st() { return [RegExp.$1, RegExp.$2, RegExp.$3, RegExp.lastMatch, RegExp.lastParen,
		    RegExp.leftContext, RegExp.rightContext, RegExp.input].join("/") }
		  var m1 = /(a)(b)(c)/.exec("xabcy"); r.push(st())
		  var m2 = /(d)/.exec("1d2"); r.push(st(), m1.join(), m2.join());
		  /zz/.exec("abc"); r.push(st())
		  var g = /(e)(f)?/g; g.exec("efe"); r.push(st()); g.exec("efe"); r.push(st()); g.exec("efe"); r.push(st())
		  var f = /(h)/g; Object.defineProperty(f, "lastIndex", { writable: false, value: 0 })
		  try { f.exec("h") } catch (e) { r.push(e.constructor.name) } r.push(st());
		  /(i)(j)/.test("ij"); r.push(st());
		  "k1k2".replace(/k(\d)/g, "$1"); r.push(st());
		  "l1l2".match(/l(\d)/g); r.push(st());
		  "m,n".split(/(,)/); r.push(st());
		  "o p".search(/(p)/); r.push(st())
		  var x = /(q)(r)/.exec("qr"), y = /(s)/.exec("s"), z = /(t)(u)(v)/.exec("tuv"); r.push(x.join(), y.join(), z.join(), st())
		  checkEval(r.join(";"), "a/b/c/abc/c/x/y/xabcy;d///d/d/1/2/1d2;abc,a,b,c;d,d;d///d/d/1/2/1d2;e/f//ef/f//e/efe;e///e//ef//efe;e///e//ef//efe;TypeError;e///e//ef//efe;i/j//ij/j///ij;2///k2/2/k1//k1k2;2///l2/2/l1//l1l2;,///,/,/m/n/m,n;p///p/p/o //o p;qr,q,r;s,s;tuv,t,u,v;t/u/v/tuv/v///tuv");
});

testCase(7, function () {
var re = /a/g; re.lastIndex = 3; var same = re.compile("b", "i") === re;
		   checkEval([same, re.source, re.flags, re.lastIndex, re.test("B")].join(), "true,b,i,0,true");
});

testCase(8, function () {
checkEval((0, eval)("class R extends RegExp {} try { new R(\"a\").compile(\"b\") } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(9, function () {
checkEval(Object.getOwnPropertyDescriptor(RegExp, "$1").set === undefined &&
		  typeof Object.getOwnPropertyDescriptor(RegExp, "input").set, "function");
});

;__ce.end(undefined);
