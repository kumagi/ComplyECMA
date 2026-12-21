/*---
description: lumen regexp_spans_preserve_unicode_empty_matches_and_stateful_aliases
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function exercise() {
            var data = ['😀x', '😀y', ''], re = /(.)(?=.)/gu, other = re, out = [];
            function scan() {
                for (var j = 0; j < 3; j++) {
                    data[j].match(/(?=(.))/gu);
                    other.exec(data[j]);
                    data[j].replace(re, '');
                }
                out.push(other.lastIndex, re.lastIndex, RegExp.input, RegExp.$1, RegExp.leftContext);
            }
            for (var k = 0; k < 30; k++) {
                other = k % 2 ? re : /x/g;
                scan();
            }
            return out.join('|');
        }
        checkEval(exercise(), "0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00||0|0|\ud83d\ude00y|\ud83d\ude00|");
        

;__ce.end(undefined);
