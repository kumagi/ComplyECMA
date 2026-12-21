/*---
description: lumen jit::x64::array_loop::dense::tests::counted_paths_and_invalidated_guards
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

    var values=[1,2,3,4,5], bound=5;
    function windowSum(begin,end,offset,rounds) {
        var sum=0,i,j;
        for(i=0;i<rounds;i++){
            for(j=begin;j<end;j++){
                if(j+offset<0 || j+offset>=bound)continue;
                sum+=values[j+offset];
            }
        }
        return [sum,i,j].join();
    }
    if(windowSum(-1,4,1,3)!=="45,3,4")throw 1;
    if(windowSum(-2,7,0,2)!=="30,2,7")throw 2;
    if(windowSum(3,0,0,3)!=="0,3,3")throw 3;
    if(windowSum(1,3,1,0)!=="0,0,")throw 4;
    // An overflow during the endpoint check must take the checked path.
    if(windowSum(2147483645,2147483647,2,1)!=="0,1,2147483647")throw 5;
;
checkEval((0, eval)("\n    values=[1,2,3]; bound=3;\n    if(windowSum(-2,5,0,1)!==\"6,1,5\")throw 6;\n    var count=0;\n    Object.defineProperty(values,1,{get:function(){count++;bound=2;return 9}});\n    if(windowSum(0,3,0,1)!==\"10,1,3\" || count!==1)throw 7;\n    values=[1,,3];bound=3;\n    Object.defineProperty(Array.prototype,1,{value:11,writable:true,configurable:true});\n    var observed=windowSum(0,3,0,1);\n    delete Array.prototype[1];\n    if(observed!==\"15,1,3\")throw 8;\n    "), "undefined");

;__ce.end(undefined);
