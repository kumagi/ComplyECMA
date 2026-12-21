/*---
description: lumen repeated_searches_keep_program_and_position_separate
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let subject='aaabbbccc',patterns=[/(a+)/g,/(b+)/g,/(d+)/g,/(c+)/y],out=[];
        function use(re,s){re.exec(s);}
        for(let k=0;k<500;k++){
            let re=patterns[(k>>2)%4];
            re.lastIndex=[0,0,2,6][k%4];
            use(re,subject);
            out.push(re.lastIndex,RegExp.$1);
        }
        checkEval(out.join(','), "3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a,6,bbb,6,bbb,6,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,0,bbb,9,ccc,3,aaa,3,aaa,3,a,0,a");
    

;__ce.end(undefined);
