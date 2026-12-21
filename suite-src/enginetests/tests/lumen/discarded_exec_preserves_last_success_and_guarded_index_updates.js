/*---
description: lumen discarded_exec_preserves_last_success_and_guarded_index_updates
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const values=['a1','b2','c3','d4','e5'];
        let re=/[ac](\d)/;
        function run() {
            let i=0;
            for(;i<5;i++) re.exec(values[i]);
            return [i,RegExp.lastMatch,RegExp.$1,RegExp.input,re.lastIndex];
        }
        let result=[run()];
        re=/(z)/;
        result.push(run());
        re=/(\d)/g;
        result.push(run());
        let calls=0;
        re=/([abc])/;
        Object.defineProperty(values,3,{get(){calls++;return 'a'}});
        result.push(run(),calls);
        re.exec=function(){calls++};
        result.push(run(),calls);
        checkEval(result.join('|'), "5,c3,3,c3,0|5,c3,3,c3,0|5,5,5,e5,2|5,a,a,a,0|1|5,a,a,a,0|7");
    

;__ce.end(undefined);
