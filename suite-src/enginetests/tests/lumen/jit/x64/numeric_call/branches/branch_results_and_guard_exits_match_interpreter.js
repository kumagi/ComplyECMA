/*---
description: lumen jit::x64::numeric_call::branches::tests::branch_results_and_guard_exits_match_interpreter
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function compare(x,y) { return x === y ? 0 : x === void 0 ? -1 : y === void 0 ? 1 : x < y ? -1 : 1; }
            function negate(x) { if (x !== void 0) return -x; return 5; }
            function distance(x,y) { if (x > y) return x-y; return y-x; }
            function scale(x,y) { return 2 * (x <= y ? x + y : x - y); }
            function pick(a,b) { if (a === b) return a; if (a < b) return b; return a; }
            function diff(a,b) { return a != b ? 1 : 0; }
            function mask(x,y) { if (x >= y) return x >>> y; return y & x; }
            function evaluate(x,y) {
                return [distance(x,y),compare(x,y),Object.is(negate(x),-0),negate(y), scale(x,y), pick(x,y), diff(x,y), mask(x,y),
                        Object.is(pick(x,y),-0)].join(',');
            }
            for (var i=0; i<200; ++i) evaluate(i-75, 100-i);
            var result = [], inputs = [-0, 0, 3, -5, 3.5, NaN, Infinity, 2**50, undefined];
            for (var x of inputs) for (var y of inputs) result.push(evaluate(x,y));
            var calls = 0;
            result.push(evaluate({valueOf(){ ++calls; return 4; }}, 2), calls);
            try { evaluate({valueOf(){ throw 37; }}, 4); } catch (e) { result.push(e); }
            distance = function(x,y) { return "replacement"; };
            result.push(evaluate(3,2));
            checkEval(result.join('|'), "0,0,false,0,0,0,0,0,true|0,0,false,0,0,0,0,0,true|3,-1,false,-3,6,3,1,0,false|5,1,false,5,10,0,1,0,true|3.5,-1,false,-3.5,7,3.5,1,0,false|NaN,1,false,NaN,NaN,0,1,0,true|Infinity,-1,false,-Infinity,Infinity,Infinity,1,0,false|1125899906842624,-1,false,-1125899906842624,2251799813685248,1125899906842624,1,0,false|NaN,1,false,5,NaN,0,1,0,true|0,0,true,0,0,0,0,0,false|0,0,true,0,0,0,0,0,false|3,-1,true,-3,6,3,1,0,false|5,1,true,5,10,0,1,0,false|3.5,-1,true,-3.5,7,3.5,1,0,false|NaN,1,true,NaN,NaN,0,1,0,false|Infinity,-1,true,-Infinity,Infinity,Infinity,1,0,false|1125899906842624,-1,true,-1125899906842624,2251799813685248,1125899906842624,1,0,false|NaN,1,true,5,NaN,0,1,0,false|3,1,false,0,6,3,1,3,false|3,1,false,0,6,3,1,3,false|0,0,false,-3,12,3,0,0,false|8,1,false,5,16,3,1,0,false|0.5,-1,false,-3.5,13,3.5,1,3,false|NaN,1,false,NaN,NaN,3,1,0,false|Infinity,-1,false,-Infinity,Infinity,Infinity,1,0,false|1125899906842621,-1,false,-1125899906842624,2251799813685254,1125899906842624,1,0,false|NaN,1,false,5,NaN,3,1,0,false|5,-1,false,0,-10,0,1,0,true|5,-1,false,0,-10,0,1,0,false|8,-1,false,-3,-4,3,1,3,false|0,0,false,5,-20,-5,0,31,false|8.5,-1,false,-3.5,-3,3.5,1,3,false|NaN,1,false,NaN,NaN,-5,1,0,false|Infinity,-1,false,-Infinity,Infinity,Infinity,1,0,false|1125899906842629,-1,false,-1125899906842624,2251799813685238,1125899906842624,1,0,false|NaN,1,false,5,NaN,-5,1,0,false|3.5,1,false,0,7,3.5,1,3,false|3.5,1,false,0,7,3.5,1,3,false|0.5,1,false,-3,1,3.5,1,0,false|8.5,1,false,5,17,3.5,1,0,false|0,0,false,-3.5,14,3.5,0,0,false|NaN,1,false,NaN,NaN,3.5,1,0,false|Infinity,-1,false,-Infinity,Infinity,Infinity,1,0,false|1125899906842620.5,-1,false,-1125899906842624,2251799813685255,1125899906842624,1,0,false|NaN,1,false,5,NaN,3.5,1,0,false|NaN,1,false,0,NaN,NaN,1,0,false|NaN,1,false,0,NaN,NaN,1,0,false|NaN,1,false,-3,NaN,NaN,1,0,false|NaN,1,false,5,NaN,NaN,1,0,false|NaN,1,false,-3.5,NaN,NaN,1,0,false|NaN,1,false,NaN,NaN,NaN,1,0,false|NaN,1,false,-Infinity,NaN,NaN,1,0,false|NaN,1,false,-1125899906842624,NaN,NaN,1,0,false|NaN,1,false,5,NaN,NaN,1,0,false|Infinity,1,false,0,Infinity,Infinity,1,0,false|Infinity,1,false,0,Infinity,Infinity,1,0,false|Infinity,1,false,-3,Infinity,Infinity,1,0,false|Infinity,1,false,5,Infinity,Infinity,1,0,false|Infinity,1,false,-3.5,Infinity,Infinity,1,0,false|NaN,1,false,NaN,NaN,Infinity,1,0,false|NaN,0,false,-Infinity,Infinity,Infinity,0,0,false|Infinity,1,false,-1125899906842624,Infinity,Infinity,1,0,false|NaN,1,false,5,NaN,Infinity,1,0,false|1125899906842624,1,false,0,2251799813685248,1125899906842624,1,0,false|1125899906842624,1,false,0,2251799813685248,1125899906842624,1,0,false|1125899906842621,1,false,-3,2251799813685242,1125899906842624,1,0,false|1125899906842629,1,false,5,2251799813685258,1125899906842624,1,0,false|1125899906842620.5,1,false,-3.5,2251799813685241,1125899906842624,1,0,false|NaN,1,false,NaN,NaN,1125899906842624,1,0,false|Infinity,-1,false,-Infinity,Infinity,Infinity,1,0,false|0,0,false,-1125899906842624,4503599627370496,1125899906842624,0,0,false|NaN,1,false,5,NaN,1125899906842624,1,0,false|NaN,-1,false,0,NaN,,1,0,false|NaN,-1,false,0,NaN,,1,0,false|NaN,-1,false,-3,NaN,,1,0,false|NaN,-1,false,5,NaN,,1,0,false|NaN,-1,false,-3.5,NaN,,1,0,false|NaN,-1,false,NaN,NaN,,1,0,false|NaN,-1,false,-Infinity,NaN,,1,0,false|NaN,-1,false,-1125899906842624,NaN,,1,0,false|NaN,0,false,5,NaN,,0,0,false|2,1,false,-2,4,[object Object],1,1,false|11|37|replacement,1,false,-2,2,3,1,0,false");
        

;__ce.end(undefined);
