/*---
description: js_interpreter intl::should_format_file_sizes
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function formatFileSize(bytes, locale) {
            const units = ['B', 'KB', 'MB', 'GB', 'TB'];
            let unitIndex = 0;
            let size = bytes;
            
            while (size >= 1024 && unitIndex < units.length - 1) {
              size /= 1024;
              unitIndex++;
            }
            
            const numFmt = new Intl.NumberFormat(locale, {
              maximumFractionDigits: 2
            });
            
            return numFmt.format(size) + ' ' + units[unitIndex];
          }
          
          const results = [
            formatFileSize(500, 'en-US'),
            formatFileSize(1536, 'en-US'),
            formatFileSize(1048576, 'en-US'),
            formatFileSize(1610612736, 'en-US')
          ];
          
          checkEval(results[0].includes('500') && results[2].includes('MB'), "true");
        

;__ce.end(undefined);
