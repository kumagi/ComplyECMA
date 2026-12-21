/*---
description: lumen tests::jit_scheduler_handler_v2_empty_preempt_replays_observable_guards_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'handler v2 empty guards: ' + message;
        }
        function emptyDelivery() {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var work = new Packet(null, ID_HANDLER_A, KIND_WORK);
          work.a1 = 1;
          work.a2[1] = 77;
          var packet = new Packet(null, ID_WORKER, KIND_DEVICE);
          var target = new TaskControlBlock(null, ID_WORKER, 3, null, {
            run: function() { return null; }
          });
          target.state = STATE_SUSPENDED | STATE_HELD;
          var current = new TaskControlBlock(null, ID_HANDLER_A, 2, null, handler);
          current.state = STATE_RUNNING;
          handler.v1 = work;
          handler.v2 = packet;
          scheduler.blocks[ID_WORKER] = target;
          scheduler.blocks[ID_HANDLER_A] = null;
          scheduler.list = current;
          return [scheduler, handler, current, target, packet, work];
        }

        var originalMark = TaskControlBlock.prototype.markAsRunnable, markCalls = 0;
        TaskControlBlock.prototype.markAsRunnable = function() {
          markCalls++;
          return originalMark.call(this);
        };
        var markCase = emptyDelivery();
        markCase[0].schedule();
        TaskControlBlock.prototype.markAsRunnable = originalMark;
        check(markCalls === 1 && markCase[3].queue === markCase[4],
              'mark replacement once');
        check(markCase[3].state === 7, 'mark replacement state');

        var stateCase = emptyDelivery(), stateValue = stateCase[3].state;
        var stateGets = 0, stateSets = 0;
        Object.defineProperty(stateCase[3], 'state', {
          get: function() { stateGets++; return stateValue; },
          set: function(value) { stateSets++; stateValue = value; }, configurable: true
        });
        stateCase[0].schedule();
        check(stateGets > 0 && stateSets === 1 && stateValue === 7,
              'state accessor effects');
        check(stateCase[3].queue === stateCase[4], 'state accessor packet');

        var targetPriority = emptyDelivery(), targetPriorityGets = 0;
        Object.defineProperty(targetPriority[3], 'priority', {
          get: function() { targetPriorityGets++; return 3; }, configurable: true
        });
        targetPriority[0].schedule();
        check(targetPriorityGets === 1 && targetPriority[3].queue === targetPriority[4],
              'target priority getter once');

        // The throwing priority read happens after Handler, queue-prefix, target.queue, and
        // markAsRunnable effects in ordinary source order, but before Scheduler.current changes.
        var throwing = emptyDelivery(), currentPriorityGets = 0;
        Object.defineProperty(throwing[2], 'priority', {
          get: function() { currentPriorityGets++; throw 'priority boom'; }, configurable: true
        });
        var error = '';
        try { throwing[0].schedule(); } catch (e) { error = e; }
        check(error === 'priority boom' && currentPriorityGets === 1, 'priority throw once');
        check(throwing[1].v2 === null && throwing[4].a1 === 77 && throwing[5].a1 === 2,
              'priority throw Handler effects');
        check(throwing[0].queueCount === 1 && throwing[4].link === null &&
              throwing[4].id === ID_HANDLER_A, 'priority throw queue prefix');
        check(throwing[3].queue === throwing[4] && throwing[3].state === 7,
              'priority throw target effects');
        check(throwing[0].currentTcb === throwing[2], 'priority throw current untouched');
        'ok'
        
});

;__ce.end(undefined);
