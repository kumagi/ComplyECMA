/*---
description: go-quickjs TestJSONLongLayouts
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var text = "", n = 0;
		  for (var i = 0; i < 150; i++) {
		    text += (i ? "," : "") + '"k' + i + '":' + i;
		    var o = JSON.parse("{" + text + "}");
		    n += JSON.stringify(o).length + JSON.stringify(o).length;
		  }
		  checkEval([n, JSON.stringify(o) === "{" + text + "}", JSON.stringify(Object.keys(o).slice(148))].join(), "203430,true,[\"k148\",\"k149\"]");
});

testCase(1, function () {
var long = "k".repeat(5000), mk = function () { var o = {}; o[long] = 1; o.b = 2; return o; };
		  var s = JSON.stringify(mk()); JSON.stringify(mk()); JSON.stringify(mk());
		  Object.prototype.toJSON = function () { return "found"; };
		  var f = JSON.stringify(mk()); delete Object.prototype.toJSON;
		  checkEval([s.length, f, JSON.stringify(mk()) === s].join(), "5012,\"found\",true");
});

testCase(2, function () {
(function () {return (0, eval)("var text = \"\", n = 0;\n\t\t  for (var i = 0; i < 150; i++) {\n\t\t    text += (i ? \",\" : \"\") + '\"k' + i + '\":' + i;\n\t\t    var o = JSON.parse(\"{\" + text + \"}\");\n\t\t    n += JSON.stringify(o).length + JSON.stringify(o).length;\n\t\t  }\n\t\t  [n, JSON.stringify(o) === \"{\" + text + \"}\", JSON.stringify(Object.keys(o).slice(148))].join()");})()
;
checkEval((function () {return (0, eval)("var long = \"k\".repeat(5000), mk = function () { var o = {}; o[long] = 1; o.b = 2; return o; };\n\t\t  var s = JSON.stringify(mk()); JSON.stringify(mk()); JSON.stringify(mk());\n\t\t  Object.prototype.toJSON = function () { return \"found\"; };\n\t\t  var f = JSON.stringify(mk()); delete Object.prototype.toJSON;\n\t\t  [s.length, f, JSON.stringify(mk()) === s].join()");})(), "5012,\"found\",true");
});

;__ce.end(undefined);
