/*---
description: lumen bytecode::array_destructure::tests::pair_assignment_order_and_abrupt_completions
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('dense destructure');} 
            function swap(a,b){[a,b]=[b,a];return a*10+b}
            function duplicate(a){[a,a]=[a+1,a+2];return a}
            function partial(){
                let a=1,b=2;
                try {[a,b]=[3,4]} catch(e) {return a*10+b}
                return 0
            }
            function tdz(){
                let a=1;
                try {[a,b]=[3,4]} catch(e) {return e instanceof ReferenceError && a===3}
                let b;
            }
            assert(swap(4,8)===84 && duplicate(1)===3 && tdz());
            function fail(){throw 9}
            function rhs(a,b){
                try {[a,b]=[a++,fail()]} catch(e) {return a*10+b}
            }
            assert(rhs(1,4)===24);
            let log='';
            function left(){log+='L';return 3}
            function right(){
                log+='R';
                Array.prototype[Symbol.iterator]=function(){
                    log+='I'+this[0]+this[1];
                    let k=0;
                    return {next(){log+='N';return {value:++k}},return(){log+='C';return {}}}
                };
                return 4
            }
            function order(){let a,b;[a,b]=[left(),right()];return a*10+b}
            assert(order()===12 && log==='LRI34NNC');
            let closed=0;
            Array.prototype[Symbol.iterator]=function(){
                let k=0;
                return {next(){if(k++)throw 9;return {value:7}},return(){closed++;return {}}}
            };
            assert(partial()===72 && closed===0);
            Array.prototype[Symbol.iterator]=function(){
                return {next(){return {value:5}},return(){closed++;throw 8}}
            };
            assert(partial()===55 && closed===1);
            Array.prototype[Symbol.iterator]=function(){
                let k=0;
                return {next(){return {value:++k,done:k>1}},return(){closed++;return {}}}
            };
            assert(duplicate(2)===undefined && closed===1);
            ; checkEval('passed', "passed");

;__ce.end(undefined);
