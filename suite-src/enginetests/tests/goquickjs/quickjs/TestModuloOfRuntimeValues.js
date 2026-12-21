/*---
description: go-quickjs TestModuloOfRuntimeValues
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function m(a, b) { var r = a % b; return r === 0 && 1 / r < 0 ? "-0" : String(r); }
	  var pairs = [[7, 3], [7, -3], [-7, 3], [-7, -3], [6, 3], [-6, 3], [0, 5], [-0, 5], [5, 0],
	    [-5, 0], [2147483647, 2], [-2147483648, -1], [-2147483648, 3], [2147483648, 3],
	    [5.5, 2], [5, 2.5], [1, 2147483647], [3, -2147483648], [NaN, 3], [3, NaN], [Infinity, 3], [3, Infinity]];
	  var out = []; for (var i = 0; i < pairs.length; i++) out.push(m(pairs[i][0], pairs[i][1])); checkEval(out.join(" "), "1 1 -1 -1 0 -0 0 -0 NaN NaN 1 -0 -2 2 1.5 0 1 3 NaN NaN NaN 3");

;__ce.end(undefined);
