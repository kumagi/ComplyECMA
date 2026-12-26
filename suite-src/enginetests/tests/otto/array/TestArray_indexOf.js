/*---
description: otto array::TestArray_indexOf
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
['a', 'b', 'c', 'b'].indexOf('b')
;
checkEval(['a', 'b', 'c', 'b'].indexOf('b', 2), "3");
checkEval(['a', 'b', 'c', 'b'].indexOf('b', -2), "3");

            Object.prototype.indexOf = Array.prototype.indexOf;
            var abc = {0: 'a', 1: 'b', 2: 'c', length: 3};
            checkEval(abc.indexOf('c'), "2");
        
checkEval([true].indexOf(true, "-Infinity"), "0");

            var target = {};
            Math[3] = target;
            Math.length = 5;
            checkEval(Array.prototype.indexOf.call(Math, target) === 3, "true");
        

            var _NaN = NaN;
            var abc = new Array("NaN", undefined, 0, false, null, {toString:function(){return NaN}}, "false", _NaN, NaN);
            checkEval(abc.indexOf(NaN), "-1");
        

            var abc = {toString:function (){return 0}};
            var def = 1;
            var ghi = -(4/3);
            var jkl = new Array(false, undefined, null, "0", abc, -1.3333333333333, "string", -0, true, +0, def, 1, 0, false, ghi, -(4/3));
            checkEval([ jkl.indexOf(-(4/3)), jkl.indexOf(0), jkl.indexOf(-0), jkl.indexOf(1) ], "14,7,7,10");
        

;__ce.end(undefined);
