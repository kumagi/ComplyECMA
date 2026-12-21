/*---
description: lumen tests::jit_scheduler_active_handler_null_full_transfers_delivery_and_completion_owners
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'handler null owners: ' + message;
        }
        function makeCase(count, payload, workLink, packetLink, queued,
                          targetPriority, holdTarget) {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var work = new Packet(workLink, ID_WORKER, KIND_WORK);
          work.a1 = count;
          work.a2[count] = payload;
          var packet = new Packet(packetLink, ID_WORKER, KIND_DEVICE);
          var target = new TaskControlBlock(
              null, ID_WORKER, targetPriority, queued, { run: function() {
                throw 'held/off-list target ran';
              }});
          if (holdTarget) target.state = target.state | STATE_HELD;
          var current = new TaskControlBlock(
              null, ID_HANDLER_A, 2, null, handler);
          current.state = STATE_RUNNING;
          scheduler.blocks[ID_WORKER] = target;
          // A later completed Handler packet deliberately terminates the isolated schedule.
          scheduler.blocks[ID_HANDLER_A] = null;
          scheduler.list = current;
          handler.v1 = work;
          handler.v2 = packet;
          return {
            scheduler: scheduler, handler: handler, work: work, packet: packet,
            current: current, target: target, queued: queued,
            workLink: workLink, packetLink: packetLink
          };
        }

        // One-node delivery keeps current unchanged and can take the graph fast-resume edge.
        // The following completed-work miss terminates without disturbing the appended owner.
        var queued = new Packet(null, ID_WORKER, KIND_DEVICE);
        var oneNode = makeCase(DATA_SIZE - 1, 71, null, null, queued, 1, false);
        oneNode.scheduler.schedule();
        check(oneNode.scheduler.queueCount === 2 && queued.link === oneNode.packet &&
              oneNode.packet.link === oneNode.work && oneNode.work.link === null,
              'one-node delivery/completion publication');
        check(oneNode.packet.a1 === 71 &&
              oneNode.packet.id === ID_HANDLER_A, 'one-node packet writes');
        check(oneNode.handler.v2 === null && oneNode.handler.v1 === null &&
              oneNode.work.a1 === DATA_SIZE, 'one-node Handler writes');

        // Empty/preempting delivery stops on a held target. P.link's sole list owner moves to
        // Handler.v2 while the former Handler.v2 owner moves into target.queue.
        var packetTail = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
        packetTail.a2[0] = 81;
        var preempt = makeCase(1, 72, null, packetTail, null, 3, true);
        preempt.scheduler.schedule();
        check(preempt.handler.v2 === packetTail && packetTail.a2[0] === 81,
              'delivery successor owner');
        check(preempt.target.queue === preempt.packet && preempt.packet.link === null &&
              preempt.packet.a1 === 72, 'delivery packet owner');
        check(preempt.current.state === STATE_RUNNING &&
              preempt.scheduler.currentTcb === null, 'delivery preempt completion');

        // Completed-v1 queue transfers W.link into Handler.v1 and W into target.queue without
        // transient retains. The next Handler iteration observes the successor and suspends.
        var workTail = new Packet(null, ID_HANDLER_A, KIND_WORK);
        workTail.a1 = 0;
        workTail.a2[0] = 82;
        var completed = makeCase(DATA_SIZE, 73, workTail, null, null, 1, true);
        completed.handler.v2 = null;
        completed.scheduler.schedule();
        check(completed.handler.v1 === workTail && workTail.a2[0] === 82,
              'completion successor owner');
        check(completed.target.queue === completed.work && completed.work.link === null &&
              completed.work.id === ID_HANDLER_A, 'completion packet owner');
        check(completed.scheduler.queueCount === 1 &&
              completed.current.state === STATE_SUSPENDED, 'completion scheduler writes');

        // W=P is intentionally outside the direct delivery transaction. Untouched pc59 replay
        // must preserve the source-ordered double a1 write and publish exactly one packet.
        var aliasQueued = new Packet(null, ID_WORKER, KIND_DEVICE);
        var alias = makeCase(3, 74, null, null, aliasQueued, 1, false);
        alias.handler.v1 = alias.packet;
        alias.packet.a1 = 3;
        alias.packet.a2[3] = 74;
        alias.scheduler.schedule();
        check(alias.handler.v1 === null && alias.handler.v2 === null &&
              alias.packet.a1 === DATA_SIZE, 'delivery alias write order');
        check(aliasQueued.link === alias.packet && alias.packet.link === null &&
              alias.scheduler.queueCount === 1, 'delivery alias owner');
        'ok'
        
});

;__ce.end(undefined);
