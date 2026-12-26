/*---
description: otto array::TestArray_lastIndexOf
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
['a', 'b', 'c', 'b'].lastIndexOf('b')
;
checkEval(['a', 'b', 'c', 'b'].lastIndexOf('b', 2), "1");
checkEval(['a', 'b', 'c', 'b'].lastIndexOf('b', -2), "1");

            Object.prototype.lastIndexOf = Array.prototype.lastIndexOf;
            var abc = {0: 'a', 1: 'b', 2: 'c', 3: 'b', length: 4};
            checkEval(abc.lastIndexOf('b'), "3");
        

            var target = {};
            Math[3] = target;
            Math.length = 5;
            checkEval([ Array.prototype.lastIndexOf.call(Math, target) === 3 ], "true");
        

            var _NaN = NaN;
            var abc = new Array("NaN", undefined, 0, false, null, {toString:function(){return NaN}}, "false", _NaN, NaN);
            checkEval(abc.lastIndexOf(NaN), "-1");
        

            var abc = {toString:function (){return 0}};
            var def = 1;
            var ghi = -(4/3);
            var jkl = new Array(false, undefined, null, "0", abc, -1.3333333333333, "string", -0, true, +0, def, 1, 0, false, ghi, -(4/3));
            checkEval([ jkl.lastIndexOf(-(4/3)), jkl.indexOf(0), jkl.indexOf(-0), jkl.indexOf(1) ], "15,7,7,10");
        

;__ce.end(undefined);
