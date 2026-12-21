/*---
description: lumen bytecode::array_destructure::tests::pair_assignment_closes_inner_then_outer_on_abrupt_exit
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('dense destructure');} 
            let log='';
            const proto=Object.getPrototypeOf([].values());
            proto.return=function(){
                log+='I';
                throw 7
            };
            const source={
                [Symbol.iterator](){
                    return {
                        next(){return {value:4}},
                        return(){log+='O';throw 9}
                    }
                }
            };
            function run(xs){
                let a=2,b=3;
                try {for (const x of xs) [a,b]=[b,(a+x)%17]}
                catch(e){return 100*a+10*b+e}
            }
            assert(run(source)===367 && log==='IO');
            ; checkEval('passed', "passed");

;__ce.end(undefined);
