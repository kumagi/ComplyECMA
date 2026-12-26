/*---
description: js_interpreter es2018_features::should_use_dotAll_flag_with_named_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const text = 'START\ncontent\nEND';
        const regex = /START(?<content>.*)END/s;
        const match = text.match(regex);
        checkEval(match.groups.content.includes('content'), "true");
      

;__ce.end(undefined);
