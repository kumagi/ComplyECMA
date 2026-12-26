/*---
description: js_interpreter es2018_features::should_match_HTML_tags_across_lines
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const html = '<div>\n  content\n</div>';
          const regex = /<div>.*<\/div>/s;
          checkEval(regex.test(html), "true");
        

;__ce.end(undefined);
