/*---
description: lumen interpreter::arrays::tests::regexp_capture_arrays_keep_descriptors_indices_and_unicode_values
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

                function assert(v){if(!v)throw new Error('capture arrays');}
                function match(){return /(a)(b)?/d.exec('za');}
                for(var k=0;k<80;k++){
                    var m=match();
                    assert(m.length===3&&m[0]==='a'&&m[1]==='a'&&m[2]===undefined);
                    assert(m.index===1&&m.input==='za'&&m.groups===undefined);
                    assert(Object.keys(m).join(',')==='0,1,2,index,input,groups,indices');
                    assert(m.indices.length===3&&m.indices[0][0]===1&&m.indices[0][1]===2);
                    assert(m.indices[1][0]===1&&m.indices[1][1]===2&&m.indices[2]===undefined);
                    assert(m.indices[0]!==m.indices[1]);
                    m.indices[0].push({keep:9});$262.gc();assert(m.indices[0][2].keep===9);
                    var p=Object.getOwnPropertyDescriptor(m,'indices');
                    assert(p.writable&&p.enumerable&&p.configurable);
                }
                var u=/(.)(.)/du.exec('x😀z');
                assert(u[1]==='x'&&u[2]==='😀'&&u.indices[2][0]===1&&u.indices[2][1]===3);
                var halves=/(.)(.)/d.exec('😀');
                assert(halves[1].charCodeAt(0)===0xd83d&&halves[2].charCodeAt(0)===0xde00);
                var pieces='a,b,c'.split(',');assert(pieces.join('|')==='a|b|c');
                checkEval(assert(Object.entries({a:1,b:2})[1][1]===2), "undefined");
            

;__ce.end(undefined);
