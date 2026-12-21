/*---
description: lumen tests::jit_scheduler_handler_incoming_delivery_fuses_preempt_and_replays_late_guards
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'handler incoming delivery: ' + message;
        }
        function emptyTarget(targetPriority, currentPriority, payload) {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var work = new Packet(null, ID_HANDLER_A, KIND_WORK);
          work.a1 = 1;
          work.a2[1] = payload;
          var packet = new Packet(null, ID_WORKER, KIND_DEVICE);
          var seen = { packet: null, handlerState: -1, wasCurrent: false };
          var current, target;
          var task = {
            run: function(value) {
              seen.packet = value;
              seen.handlerState = current.state;
              seen.wasCurrent = scheduler.currentTcb === target;
              return null;
            }
          };
          target = new TaskControlBlock(null, ID_WORKER, targetPriority, null, task);
          current = new TaskControlBlock(target, ID_HANDLER_A, currentPriority, packet, handler);
          scheduler.blocks[ID_WORKER] = target;
          scheduler.blocks[ID_HANDLER_A] = current;
          scheduler.list = current;
          handler.v1 = work;
          return [scheduler, handler, current, target, work, packet, seen];
        }

        // The fused empty-target arm must publish exactly one packet owner and immediately
        // preempt when the target priority is higher. The Handler has not run its later suspend.
        var preempt = emptyTarget(3, 2, 71);
        preempt[0].schedule();
        check(preempt[6].packet === preempt[5] && preempt[6].wasCurrent,
              'preempt packet/current');
        check(preempt[6].handlerState === STATE_RUNNING,
              'preempt happens before Handler suspend');
        check(preempt[5].a1 === 71 && preempt[5].id === ID_HANDLER_A &&
              preempt[5].link === null, 'preempt packet fields');
        check(preempt[1].v2 === null && preempt[4].a1 === 2 &&
              preempt[0].queueCount === 1, 'preempt Handler writes');

        // The same empty target with a lower priority must decline the fused preempt guard and
        // replay pc59. Handler suspends before the linked target is selected, with no duplicates.
        var noPreempt = emptyTarget(1, 2, 72);
        noPreempt[0].schedule();
        check(noPreempt[6].packet === noPreempt[5] && noPreempt[6].wasCurrent,
              'nonpreempt packet/current');
        check(noPreempt[6].handlerState === STATE_SUSPENDED,
              'nonpreempt runs after Handler suspend');
        check(noPreempt[5].a1 === 72 && noPreempt[4].a1 === 2 &&
              noPreempt[0].queueCount === 1, 'nonpreempt writes once');

        function twoNodeTarget() {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var work = new Packet(null, ID_HANDLER_A, KIND_WORK);
          work.a1 = 1;
          work.a2[1] = 73;
          var packet = new Packet(null, ID_WORKER, KIND_DEVICE);
          var tail = new Packet(null, ID_WORKER, KIND_DEVICE);
          var head = new Packet(tail, ID_WORKER, KIND_DEVICE);
          var target = new TaskControlBlock(null, ID_WORKER, 1, head, {
            run: function() { return null; }
          });
          var current = new TaskControlBlock(null, ID_HANDLER_A, 2, packet, handler);
          scheduler.blocks[ID_WORKER] = target;
          scheduler.blocks[ID_HANDLER_A] = current;
          scheduler.list = current;
          handler.v1 = work;
          return [scheduler, handler, current, target, work, packet, head, tail];
        }

        // A two-node destination is intentionally outside the one-node transaction. Full replay
        // must run Packet.addTo's scan once and append rather than overwrite the existing tail.
        var scanned = twoNodeTarget();
        scanned[0].schedule();
        check(scanned[6].link === scanned[7] && scanned[7].link === scanned[5] &&
              scanned[5].link === null, 'two-node append order');
        check(scanned[0].queueCount === 1 && scanned[5].a1 === 73 &&
              scanned[4].a1 === 2 && scanned[1].v2 === null,
              'two-node replay writes once');

        function latePayloadThrow() {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var work = new Packet(null, ID_HANDLER_A, KIND_WORK);
          work.a1 = 1;
          var payload = {}, hits = { value: 0 };
          Object.defineProperty(payload, '1', {
            get: function() { hits.value++; throw 'payload boom'; }, configurable: true
          });
          // Keep the Packet's warmed shape unchanged while making a2 non-packed. The incoming
          // prefix can fuse, but the later delivery guard must decline before committing.
          work.a2 = payload;
          var packet = new Packet(null, ID_WORKER, KIND_DEVICE);
          var queued = new Packet(null, ID_WORKER, KIND_DEVICE);
          var target = new TaskControlBlock(null, ID_WORKER, 1, queued, {
            run: function() { return null; }
          });
          var current = new TaskControlBlock(null, ID_HANDLER_A, 2, packet, handler);
          scheduler.blocks[ID_WORKER] = target;
          scheduler.blocks[ID_HANDLER_A] = current;
          scheduler.list = current;
          handler.v1 = work;
          return [scheduler, handler, current, target, work, packet, queued, hits];
        }

        // Original execution has already published the incoming packet to v2 and advanced v2
        // back to Null when the payload getter throws. Replaying from pc161 would miss that order.
        var late = latePayloadThrow(), error = '';
        try { late[0].schedule(); } catch (e) { error = e; }
        check(error === 'payload boom' && late[7].value === 1, 'late throw once');
        check(late[1].v2 === null && late[5].link === null && late[5].a1 === 0 &&
              late[5].id === ID_WORKER, 'late prefix/delivery checkpoint');
        check(late[4].a1 === 1 && late[0].queueCount === 0 &&
              late[3].queue === late[6] && late[6].link === null,
              'late queue untouched');
        check(late[2].queue === null && late[2].state === STATE_RUNNING &&
              late[0].currentTcb === late[2], 'late active effects');
        'ok'
        
});

;__ce.end(undefined);
