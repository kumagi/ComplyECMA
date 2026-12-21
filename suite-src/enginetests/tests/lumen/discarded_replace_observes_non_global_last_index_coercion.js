/*---
description: lumen discarded_replace_observes_non_global_last_index_coercion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var re=/a/, hits=0, text=['aba','bab','ab'];
        function replaceAll() {
            for (var i=0;i<3;i++) text[i].replace(re, 'z');
        }
        for(var k=0;k<80;k++) replaceAll();
        re.lastIndex={valueOf:function(){hits++;return 1;}};
        replaceAll();
        var before=hits;
        re.lastIndex={valueOf:function(){hits++;throw Error('observed');}};
        var message='skipped';
        try{replaceAll();}catch(e){message=e.message;}
        checkEval([before,hits,message].join('/'), "3/4/observed");
    

;__ce.end(undefined);
