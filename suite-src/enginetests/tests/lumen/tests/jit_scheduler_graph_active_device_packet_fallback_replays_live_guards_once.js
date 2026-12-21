/*---
description: lumen tests::jit_scheduler_graph_active_device_packet_fallback_replays_live_guards_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'graph Active Device fallback guards: ' + message;
        }
        function oneHold(code) {
          var scheduler = new Scheduler();
          scheduler.addIdleTask(ID_IDLE, 0, null, 1);
          scheduler.addWorkerTask(ID_WORKER, 1000, null);
          scheduler.addHandlerTask(ID_HANDLER_A, 2000, null);
          scheduler.addHandlerTask(ID_HANDLER_B, 3000, null);
          var packet = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
          packet.a1 = code;
          packet.a2[0] = { code: code + 1000 };
          scheduler.addDeviceTask(ID_DEVICE_A, 4000, packet);
          scheduler.addDeviceTask(ID_DEVICE_B, 5000, null);
          for (var id = 0; id < NUMBER_OF_IDS; id++) {
            if (id !== ID_DEVICE_A) scheduler.blocks[id].state = STATE_HELD;
          }
          return [scheduler, scheduler.blocks[ID_DEVICE_A],
                  scheduler.blocks[ID_DEVICE_A].task];
        }

        var originalRun = DeviceTask.prototype.run;
        var runCase = oneHold(71), runHits = 0, runEntry = '';
        DeviceTask.prototype.run = function(packet) {
          runHits++;
          runEntry = [packet.a1, runCase[1].queue === null,
                      runCase[1].state, runCase[0].currentId,
                      runCase[0].currentTcb === runCase[1], this.v1 === null].join('|');
          return originalRun.call(this, packet);
        };
        runCase[0].schedule();
        DeviceTask.prototype.run = originalRun;
        check(runHits === 1 && runEntry === '71|true|0|4|true|true',
              'changed Device.run once at source entry');
        check(runCase[2].v1.a1 === 71 && runCase[1].state === STATE_HELD &&
              runCase[0].holdCount === 1, 'changed Device.run result');

        var originalHold = Scheduler.prototype.holdCurrent;
        var holdCase = oneHold(72), holdHits = 0, holdEntry = '';
        Scheduler.prototype.holdCurrent = function() {
          holdHits++;
          holdEntry = [holdCase[2].v1.a1, holdCase[1].queue === null,
                       holdCase[1].state, this.holdCount,
                       this.currentId, this.currentTcb === holdCase[1]].join('|');
          return originalHold.call(this);
        };
        holdCase[0].schedule();
        Scheduler.prototype.holdCurrent = originalHold;
        check(holdHits === 1 && holdEntry === '72|true|0|0|4|true',
              'changed holdCurrent once after Device.v1');
        check(holdCase[2].v1.a1 === 72 && holdCase[1].state === STATE_HELD &&
              holdCase[0].holdCount === 1, 'changed holdCurrent result');

        var originalMark = TaskControlBlock.prototype.markAsHeld;
        var markCase = oneHold(73), markHits = 0, markEntry = '';
        TaskControlBlock.prototype.markAsHeld = function() {
          markHits++;
          markEntry = [markCase[2].v1.a1, markCase[1].queue === null,
                       this.state, markCase[0].holdCount,
                       markCase[0].currentId,
                       markCase[0].currentTcb === this].join('|');
          return originalMark.call(this);
        };
        markCase[0].schedule();
        TaskControlBlock.prototype.markAsHeld = originalMark;
        check(markHits === 1 && markEntry === '73|true|0|1|4|true',
              'changed markAsHeld once after count');
        check(markCase[2].v1.a1 === 73 && markCase[1].state === STATE_HELD &&
              markCase[0].holdCount === 1, 'changed markAsHeld result');

        // Observable descriptors must reject eager graph use without being invoked, then execute
        // exactly where the source operation occurs. The stored values retain the only packet
        // owner after each helper's locals disappear.
        var v1Case = oneHold(74), storedV1 = null, v1Gets = 0, v1Sets = 0;
        Object.defineProperty(v1Case[2], 'v1', {
          configurable: true,
          get: function() { v1Gets++; return storedV1; },
          set: function(value) { v1Sets++; storedV1 = value; }
        });
        v1Case[0].schedule();
        check(v1Gets === 0 && v1Sets === 1 && storedV1.a1 === 74 &&
              storedV1.a2[0].code === 1074,
              'Device.v1 descriptor once and last owner');

        var linkCase = oneHold(75), storedLink = linkCase[1].link, linkGets = 0;
        Object.defineProperty(linkCase[1], 'link', {
          configurable: true,
          get: function() { linkGets++; return storedLink; }
        });
        linkCase[0].schedule();
        check(linkGets === 1 && linkCase[2].v1.a1 === 75 &&
              linkCase[1].state === STATE_HELD &&
              linkCase[0].currentTcb === null,
              'TCB.link descriptor once after hold effects');

        var countCase = oneHold(76), count = 0, countGets = 0, countSets = 0;
        Object.defineProperty(countCase[0], 'holdCount', {
          configurable: true,
          get: function() { countGets++; return count; },
          set: function(value) { countSets++; count = value; }
        });
        countCase[0].schedule();
        check(countGets === 1 && countSets === 1 && count === 1 &&
              countCase[2].v1.a1 === 76 && countCase[1].state === STATE_HELD,
              'holdCount descriptor once');

        // A pre-existing v1 alias takes the ordinary Device fallback's overwrite path.
        var aliasCase = oneHold(78), aliasPacket = aliasCase[1].queue;
        aliasCase[2].v1 = aliasPacket;
        aliasCase[0].schedule();
        check(aliasCase[2].v1 === aliasPacket && aliasPacket.a1 === 78 &&
              aliasCase[1].state === STATE_HELD &&
              aliasCase[0].holdCount === 1 && aliasCase[0].currentTcb === null,
              'pre-existing Device.v1 packet alias');

        // A role-local foreign scheduler preserves ordinary Device fallback semantics. Its
        // currentTcb edge is the only fixture owner of the active TCB
        // outside the canonical scheduler graph while holdCurrent executes.
        var foreignCase = oneHold(77), foreign = new Scheduler();
        foreign.currentTcb = foreignCase[1];
        foreignCase[2].scheduler = foreign;
        foreignCase[0].schedule();
        check(foreign.holdCount === 1 && foreign.currentTcb === foreignCase[1] &&
              foreignCase[0].holdCount === 0,
              'foreign scheduler receives hold');
        check(foreignCase[2].v1.a1 === 77 &&
              foreignCase[1].state === STATE_HELD &&
              foreignCase[0].currentId === ID_DEVICE_A &&
              foreignCase[0].currentTcb === null,
              'foreign scheduler ordinary completion');
        'ok'
        
});

;__ce.end(undefined);
