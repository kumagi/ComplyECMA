/*---
description: lumen tests::jit_scheduler_handler_v2_empty_preempt_preserves_effects_and_owners
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'handler v2 empty: ' + message;
        }
        function emptyDelivery(targetState, targetPriority, currentPriority, payload) {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var work = new Packet(null, ID_HANDLER_A, KIND_WORK);
          work.a1 = 1;
          work.a2[1] = payload;
          var packet = new Packet(null, ID_WORKER, KIND_DEVICE);
          var observed = { calls: 0, packet: null };
          var target = new TaskControlBlock(null, ID_WORKER, targetPriority, null, {
            run: function(value) {
              observed.calls++;
              observed.packet = value;
              return null;
            }
          });
          target.state = targetState;
          var current = new TaskControlBlock(null, ID_HANDLER_A, currentPriority, null, handler);
          current.state = STATE_RUNNING;
          handler.v1 = work;
          handler.v2 = packet;
          scheduler.blocks[ID_WORKER] = target;
          scheduler.blocks[ID_HANDLER_A] = null;
          scheduler.list = current;
          return [scheduler, handler, current, target, packet, work, observed];
        }

        // A held higher-priority target exposes the transaction after preemption without
        // consuming the packet on the following scheduler iteration.
        var held = emptyDelivery(STATE_SUSPENDED | STATE_HELD, 3, 2, 91);
        var successor = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
        successor.a2[0] = 92;
        held[4].link = successor;
        held[0].schedule();
        check(held[0].queueCount === 1, 'held queue count');
        check(held[1].v2 === successor && held[4].link === null, 'held owner moves');
        check(held[4].a1 === 91 && held[5].a1 === 2, 'held numeric writes');
        check(held[4].id === ID_HANDLER_A, 'held packet id');
        check(held[3].queue === held[4] && held[3].state === 7, 'held target publish');
        check(held[6].calls === 0 && held[0].currentTcb === null, 'held preemption');

        // The source successor may be the old current TCB. Its link owner moves to Handler.v2
        // before Scheduler.current releases its separate owner.
        var currentLink = emptyDelivery(STATE_SUSPENDED | STATE_HELD, 4, 2, 93);
        currentLink[4].link = currentLink[2];
        currentLink[0].schedule();
        check(currentLink[1].v2 === currentLink[2], 'L=C survives current release');
        check(currentLink[1].v2.priority === 2 && currentLink[4].link === null,
              'L=C remains live');
        check(currentLink[3].queue === currentLink[4], 'L=C packet move');

        // A suspended target immediately consumes the newly queued packet after preemption.
        var consume = emptyDelivery(STATE_SUSPENDED, 3, 2, 94);
        consume[0].schedule();
        check(consume[6].calls === 1 && consume[6].packet === consume[4],
              'suspended target consumes identity');
        check(consume[3].queue === null && consume[3].state === STATE_RUNNING,
              'suspended target state');
        check(consume[1].v2 === null && consume[4].a1 === 94, 'consume source writes');

        // The runnable bit is read from the live global, not baked into generated code.
        var oldRunnable = STATE_RUNNABLE;
        STATE_RUNNABLE = 8;
        var liveFlag = emptyDelivery(STATE_HELD, 5, 2, 95);
        liveFlag[0].schedule();
        STATE_RUNNABLE = oldRunnable;
        check(liveFlag[3].queue === liveFlag[4] && liveFlag[3].state === 12,
              'live runnable flag');

        // Non-preemption deliberately replays, but all ordinary effects must still occur once.
        var noPreempt = emptyDelivery(STATE_SUSPENDED | STATE_HELD, 1, 2, 96);
        noPreempt[0].schedule();
        check(noPreempt[0].queueCount === 1 && noPreempt[3].queue === noPreempt[4],
              'nonpreempt queue');
        check(noPreempt[3].state === 7 && noPreempt[4].a1 === 96,
              'nonpreempt state and payload');
        'ok'
        
});

;__ce.end(undefined);
