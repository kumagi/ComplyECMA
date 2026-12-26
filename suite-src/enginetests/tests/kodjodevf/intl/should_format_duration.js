/*---
description: js_interpreter intl::should_format_duration
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function formatDuration(totalSeconds, locale) {
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;
            
            const parts = [];
            const listFmt = new Intl.ListFormat(locale, { type: 'unit', style: 'narrow' });
            
            if (hours > 0) parts.push(hours + 'h');
            if (minutes > 0) parts.push(minutes + 'm');
            if (seconds > 0 || parts.length === 0) parts.push(seconds + 's');
            
            return listFmt.format(parts);
          }
          
          const duration = formatDuration(3725, 'en-US');
          checkEval(duration.includes('1h') && duration.includes('2m') && duration.includes('5s'), "true");
        

;__ce.end(undefined);
