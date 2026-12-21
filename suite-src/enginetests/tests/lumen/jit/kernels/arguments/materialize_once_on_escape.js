/*---
description: lumen jit::kernels::arguments::materialize_once_on_escape
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var first, last, saved, original=Array.prototype.values, log=[];
        function pass(){ first.apply(this, arguments); return last.apply(this, arguments); }
        function multiply(x,y){return x*y}
        function escape(recv,list) {
            log.push(list===saved,list.callee===pass,list[Symbol.iterator]===original);
            return list[0];
        }
        first=multiply; last=multiply;
        for (let i=0;i<200;i++) if(pass(i,3)!==3*i)throw 'forward';
        first=function(){Array.prototype.values=null; last.apply=escape};
        log.push(pass(9,2));
        Array.prototype.values=original;
        first.apply=function(recv,list){saved=list; list[0]=4};
        log.push(pass(1,2));
        delete last.apply;
        log.push(pass(1,2));
        function strict(){'use strict';return last.apply(this,arguments)}
        last.apply=function(recv,list){try{list.callee}catch(e){return e.name}};
        log.push(strict(5));
        delete last.apply;
        last=function(){throw 42};
        try{strict(6)}catch(e){log.push(e)}
        checkEval(log.join(','), "false,true,true,9,true,true,true,4,8,TypeError,42");
    

;__ce.end(undefined);
