/*---
description: otto runtime::TestBinaryShiftOperation
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            high = (1 << 30) - 1 + (1 << 30)
            low = -high - 1
            abc = 23 << 1
            def = -105 >> 1
            ghi = 23 << 2
            jkl = 1 >>> 31
            mno = 1 << 64
            pqr = 1 >> 2
            stu = -2 >> 4
            vwx = low >> 1
            yz = low >>> 1
;
checkEval(abc, "46");
checkEval(def, "-53");
checkEval(ghi, "92");
checkEval(jkl, "0");
checkEval(mno, "1");
checkEval(pqr, "0");
checkEval(stu, "-1");
checkEval(vwx, "-1073741824");
checkEval(yz, "1073741824");
checkEval([
            1e21 >>> 0, 1e21 | 0, -1e21 >>> 0, -1e21 | 0,
            1e21 << 1, 1e21 >> 1, 9.3e18 >>> 0, (Math.pow(2, 63) + Math.pow(2, 12)) | 0,
            String.fromCharCode(Math.pow(2, 63) + Math.pow(2, 12)).charCodeAt(0)
        ].join(), "3735027712,-559939584,559939584,559939584,-1119879168,-279969792,4213309440,4096,4096");

;__ce.end(undefined);
