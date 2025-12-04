'use client';

import { useState } from 'react';

interface Process {
  id: number;
  arrivalTime: number;
  burstTime: number;
  priority?: number;
}

interface ScheduledProcess extends Process {
  startTime: number;
  completionTime: number;
  turnaroundTime: number;
  waitingTime: number;
}

type Algorithm = 'FCFS' | 'SJF' | 'RR' | 'Priority';

export default function CPUScheduler() {
  const [processes, setProcesses] = useState<Process[]>([
    { id: 1, arrivalTime: 0, burstTime: 5, priority: 2 },
    { id: 2, arrivalTime: 1, burstTime: 3, priority: 1 },
    { id: 3, arrivalTime: 2, burstTime: 8, priority: 3 },
  ]);
  
  const [algorithm, setAlgorithm] = useState<Algorithm>('FCFS');
  const [timeQuantum, setTimeQuantum] = useState(2);
  const [results, setResults] = useState<ScheduledProcess[] | null>(null);
  const [newProcess, setNewProcess] = useState<Process>({
    id: 4,
    arrivalTime: 0,
    burstTime: 1,
    priority: 1,
  });

  // FCFS Algorithm
  const scheduleFCFS = (procs: Process[]): ScheduledProcess[] => {
    const sorted = [...procs].sort((a, b) => a.arrivalTime - b.arrivalTime);
    let currentTime = 0;
    
    return sorted.map((proc) => {
      const startTime = Math.max(currentTime, proc.arrivalTime);
      const completionTime = startTime + proc.burstTime;
      const turnaroundTime = completionTime - proc.arrivalTime;
      const waitingTime = turnaroundTime - proc.burstTime;
      
      currentTime = completionTime;
      
      return {
        ...proc,
        startTime,
        completionTime,
        turnaroundTime,
        waitingTime,
      };
    });
  };

  // SJF Algorithm
  const scheduleSJF = (procs: Process[]): ScheduledProcess[] => {
    const sorted = [...procs].sort((a, b) => {
      if (a.arrivalTime === b.arrivalTime) {
        return a.burstTime - b.burstTime;
      }
      return a.arrivalTime - b.arrivalTime;
    });
    
    const scheduled: ScheduledProcess[] = [];
    const remaining = [...sorted];
    let currentTime = 0;
    
    while (remaining.length > 0) {
      const available = remaining.filter((p) => p.arrivalTime <= currentTime);
      
      if (available.length === 0) {
        currentTime = remaining[0].arrivalTime;
        continue;
      }
      
      available.sort((a, b) => a.burstTime - b.burstTime);
      const proc = available[0];
      
      const startTime = currentTime;
      const completionTime = startTime + proc.burstTime;
      const turnaroundTime = completionTime - proc.arrivalTime;
      const waitingTime = turnaroundTime - proc.burstTime;
      
      scheduled.push({
        ...proc,
        startTime,
        completionTime,
        turnaroundTime,
        waitingTime,
      });
      
      currentTime = completionTime;
      remaining.splice(remaining.indexOf(proc), 1);
    }
    
    return scheduled;
  };

  // Round Robin Algorithm
  const scheduleRR = (procs: Process[], quantum: number): ScheduledProcess[] => {
    const sorted = [...procs].sort((a, b) => a.arrivalTime - b.arrivalTime);
    const queue: { proc: Process; remainingTime: number }[] = [];
    const scheduled: Map<number, ScheduledProcess> = new Map();
    let currentTime = 0;
    let index = 0;
    
    // Initialize scheduled processes
    sorted.forEach((proc) => {
      scheduled.set(proc.id, {
        ...proc,
        startTime: -1,
        completionTime: 0,
        turnaroundTime: 0,
        waitingTime: 0,
      });
    });
    
    while (queue.length > 0 || index < sorted.length) {
      // Add newly arrived processes
      while (index < sorted.length && sorted[index].arrivalTime <= currentTime) {
        queue.push({
          proc: sorted[index],
          remainingTime: sorted[index].burstTime,
        });
        index++;
      }
      
      if (queue.length === 0) {
        currentTime = sorted[index].arrivalTime;
        continue;
      }
      
      const current = queue.shift()!;
      const schedProc = scheduled.get(current.proc.id)!;
      
      if (schedProc.startTime === -1) {
        schedProc.startTime = currentTime;
      }
      
      const executeTime = Math.min(quantum, current.remainingTime);
      currentTime += executeTime;
      current.remainingTime -= executeTime;
      
      // Add newly arrived processes before re-queuing
      while (index < sorted.length && sorted[index].arrivalTime <= currentTime) {
        queue.push({
          proc: sorted[index],
          remainingTime: sorted[index].burstTime,
        });
        index++;
      }
      
      if (current.remainingTime > 0) {
        queue.push(current);
      } else {
        schedProc.completionTime = currentTime;
        schedProc.turnaroundTime = schedProc.completionTime - current.proc.arrivalTime;
        schedProc.waitingTime = schedProc.turnaroundTime - current.proc.burstTime;
      }
    }
    
    return Array.from(scheduled.values()).filter((p) => p.startTime !== -1);
  };

  // Priority Scheduling
  const schedulePriority = (procs: Process[]): ScheduledProcess[] => {
    const sorted = [...procs].sort((a, b) => {
      if (a.arrivalTime === b.arrivalTime) {
        return (a.priority || 0) - (b.priority || 0);
      }
      return a.arrivalTime - b.arrivalTime;
    });
    
    const scheduled: ScheduledProcess[] = [];
    const remaining = [...sorted];
    let currentTime = 0;
    
    while (remaining.length > 0) {
      const available = remaining.filter((p) => p.arrivalTime <= currentTime);
      
      if (available.length === 0) {
        currentTime = remaining[0].arrivalTime;
        continue;
      }
      
      available.sort((a, b) => (a.priority || 0) - (b.priority || 0));
      const proc = available[0];
      
      const startTime = currentTime;
      const completionTime = startTime + proc.burstTime;
      const turnaroundTime = completionTime - proc.arrivalTime;
      const waitingTime = turnaroundTime - proc.burstTime;
      
      scheduled.push({
        ...proc,
        startTime,
        completionTime,
        turnaroundTime,
        waitingTime,
      });
      
      currentTime = completionTime;
      remaining.splice(remaining.indexOf(proc), 1);
    }
    
    return scheduled;
  };

  const handleSchedule = () => {
    let result: ScheduledProcess[];
    
    switch (algorithm) {
      case 'FCFS':
        result = scheduleFCFS(processes);
        break;
      case 'SJF':
        result = scheduleSJF(processes);
        break;
      case 'RR':
        result = scheduleRR(processes, timeQuantum);
        break;
      case 'Priority':
        result = schedulePriority(processes);
        break;
      default:
        result = [];
    }
    
    setResults(result);
  };

  const handleAddProcess = () => {
    setProcesses([...processes, { ...newProcess }]);
    setNewProcess({
      id: newProcess.id + 1,
      arrivalTime: 0,
      burstTime: 1,
      priority: 1,
    });
  };

  const handleRemoveProcess = (id: number) => {
    setProcesses(processes.filter((p) => p.id !== id));
  };

  const calculateAverages = () => {
    if (!results || results.length === 0) return { avgTAT: 0, avgWT: 0 };
    
    const totalTAT = results.reduce((sum, p) => sum + p.turnaroundTime, 0);
    const totalWT = results.reduce((sum, p) => sum + p.waitingTime, 0);
    
    return {
      avgTAT: (totalTAT / results.length).toFixed(2),
      avgWT: (totalWT / results.length).toFixed(2),
    };
  };

  const { avgTAT, avgWT } = calculateAverages();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-200 via-gray-100 to-white" style={{ backgroundColor: '#D1D1D1' }}>
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 animate-fade-in-up">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            CPU Scheduler <span className="text-gray-600">Simulator</span>
          </h1>
          <p className="text-gray-700 text-sm sm:text-base mb-4">
            Visualize FCFS, SJF, Round Robin, and Priority scheduling algorithms
          </p>
          <div className="w-20 h-1 bg-gray-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column - Controls */}
          <div className="lg:col-span-1 space-y-4 sm:space-y-6">
            {/* Algorithm Selection */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-300 p-4 sm:p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Select Algorithm</h2>
              <div className="space-y-2 sm:space-y-3">
                {(['FCFS', 'SJF', 'RR', 'Priority'] as Algorithm[]).map((alg) => (
                  <button
                    key={alg}
                    onClick={() => setAlgorithm(alg)}
                    className={`w-full px-4 py-2.5 sm:py-3 rounded-xl font-medium transition text-sm sm:text-base ${
                      algorithm === alg
                        ? 'bg-gray-900 text-white'
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                    }`}
                  >
                    {alg === 'FCFS' && 'First Come First Serve'}
                    {alg === 'SJF' && 'Shortest Job First'}
                    {alg === 'RR' && 'Round Robin'}
                    {alg === 'Priority' && 'Priority Scheduling'}
                  </button>
                ))}
              </div>

              {algorithm === 'RR' && (
                <div className="mt-4 pt-4 border-t border-gray-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time Quantum
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={timeQuantum}
                    onChange={(e) => setTimeQuantum(Number(e.target.value))}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm sm:text-base"
                  />
                </div>
              )}
            </div>

            {/* Add Process */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-300 p-4 sm:p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Add Process</h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Process ID
                  </label>
                  <input
                    type="number"
                    value={newProcess.id}
                    onChange={(e) =>
                      setNewProcess({ ...newProcess, id: Number(e.target.value) })
                    }
                    className="w-full px-3 sm:px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm sm:text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Arrival Time
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={newProcess.arrivalTime}
                    onChange={(e) =>
                      setNewProcess({
                        ...newProcess,
                        arrivalTime: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 sm:px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm sm:text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Burst Time
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={newProcess.burstTime}
                    onChange={(e) =>
                      setNewProcess({
                        ...newProcess,
                        burstTime: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 sm:px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm sm:text-base"
                  />
                </div>
                {algorithm === 'Priority' && (
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                      Priority (1 = highest)
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={newProcess.priority}
                      onChange={(e) =>
                        setNewProcess({
                          ...newProcess,
                          priority: Number(e.target.value),
                        })
                      }
                      className="w-full px-3 sm:px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm sm:text-base"
                    />
                  </div>
                )}
                <button
                  onClick={handleAddProcess}
                  className="w-full px-4 py-2.5 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition text-sm sm:text-base"
                >
                  Add Process
                </button>
              </div>
            </div>

            {/* Schedule Button */}
            <button
              onClick={handleSchedule}
              className="w-full px-6 py-3 sm:py-4 bg-gray-900 text-white rounded-xl font-bold text-base sm:text-lg hover:scale-105 transition shadow-lg"
            >
              Run Scheduler
            </button>
          </div>

          {/* Right Column - Results */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Process List */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-300 p-4 sm:p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Process Queue</h2>
              <div className="overflow-x-auto -mx-4 sm:mx-0">
                <div className="inline-block min-w-full align-middle px-4 sm:px-0">
                  <table className="min-w-full text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-gray-300">
                        <th className="text-left py-2 sm:py-3 px-2 font-semibold text-gray-900">
                          PID
                        </th>
                        <th className="text-left py-2 sm:py-3 px-2 font-semibold text-gray-900">
                          Arrival
                        </th>
                        <th className="text-left py-2 sm:py-3 px-2 font-semibold text-gray-900">
                          Burst
                        </th>
                        {algorithm === 'Priority' && (
                          <th className="text-left py-2 sm:py-3 px-2 font-semibold text-gray-900">
                            Priority
                          </th>
                        )}
                        <th className="text-right py-2 sm:py-3 px-2 font-semibold text-gray-900">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {processes.map((proc) => (
                        <tr key={proc.id} className="border-b border-gray-200">
                          <td className="py-2 sm:py-3 px-2 text-gray-800 font-medium">P{proc.id}</td>
                          <td className="py-2 sm:py-3 px-2 text-gray-800">
                            {proc.arrivalTime}
                          </td>
                          <td className="py-2 sm:py-3 px-2 text-gray-800">
                            {proc.burstTime}
                          </td>
                          {algorithm === 'Priority' && (
                            <td className="py-2 sm:py-3 px-2 text-gray-800">
                              {proc.priority}
                            </td>
                          )}
                          <td className="py-2 sm:py-3 px-2 text-right">
                            <button
                              onClick={() => handleRemoveProcess(proc.id)}
                              className="px-2 sm:px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition text-xs font-medium"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Results */}
            {results && (
              <>
                {/* Gantt Chart */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-300 p-4 sm:p-6 shadow-sm">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
                    Gantt Chart
                  </h2>
                  <div className="overflow-x-auto pb-4 -mx-4 sm:mx-0 px-4 sm:px-0">
                    <div className="flex min-w-max">
                      {results.map((proc, index) => (
                        <div key={index} className="flex flex-col items-center">
                          <div
                            className="bg-gray-900 text-white px-2 sm:px-4 py-2 sm:py-3 border-r-2 border-white font-medium flex items-center justify-center text-xs sm:text-sm"
                            style={{
                              width: `${Math.max(proc.burstTime * 30, 50)}px`,
                            }}
                          >
                            P{proc.id}
                          </div>
                          <div className="flex justify-between w-full text-xs text-gray-600 mt-1 px-1">
                            <span>{proc.startTime}</span>
                            <span>{proc.completionTime}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Results Table */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-300 p-4 sm:p-6 shadow-sm">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Results</h2>
                  <div className="overflow-x-auto -mx-4 sm:mx-0">
                    <div className="inline-block min-w-full align-middle px-4 sm:px-0">
                      <table className="min-w-full text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-gray-300">
                            <th className="text-left py-2 sm:py-3 px-2 font-semibold text-gray-900">
                              Process
                            </th>
                            <th className="text-left py-2 sm:py-3 px-2 font-semibold text-gray-900">
                              AT
                            </th>
                            <th className="text-left py-2 sm:py-3 px-2 font-semibold text-gray-900">
                              BT
                            </th>
                            <th className="text-left py-2 sm:py-3 px-2 font-semibold text-gray-900">
                              CT
                            </th>
                            <th className="text-left py-2 sm:py-3 px-2 font-semibold text-gray-900">
                              TAT
                            </th>
                            <th className="text-left py-2 sm:py-3 px-2 font-semibold text-gray-900">
                              WT
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {results.map((proc) => (
                            <tr key={proc.id} className="border-b border-gray-200">
                              <td className="py-2 sm:py-3 px-2 font-medium text-gray-800">
                                P{proc.id}
                              </td>
                              <td className="py-2 sm:py-3 px-2 text-gray-700">
                                {proc.arrivalTime}
                              </td>
                              <td className="py-2 sm:py-3 px-2 text-gray-700">
                                {proc.burstTime}
                              </td>
                              <td className="py-2 sm:py-3 px-2 text-gray-700">
                                {proc.completionTime}
                              </td>
                              <td className="py-2 sm:py-3 px-2 text-gray-700">
                                {proc.turnaroundTime}
                              </td>
                              <td className="py-2 sm:py-3 px-2 text-gray-700">
                                {proc.waitingTime}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="bg-gray-100 rounded-lg p-3 sm:p-4 border border-gray-300">
                      <div className="text-xs sm:text-sm text-gray-600 mb-1">
                        Average Turnaround Time
                      </div>
                      <div className="text-xl sm:text-2xl font-bold text-gray-900">
                        {avgTAT} ms
                      </div>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 sm:p-4 border border-gray-300">
                      <div className="text-xs sm:text-sm text-gray-600 mb-1">
                        Average Waiting Time
                      </div>
                      <div className="text-xl sm:text-2xl font-bold text-gray-900">
                        {avgWT} ms
                      </div>
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-300 p-4 sm:p-6 shadow-sm">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3">Legend</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 text-xs sm:text-sm">
                    <div>
                      <span className="font-semibold text-gray-900">AT:</span>{' '}
                      <span className="text-gray-700">Arrival Time</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">BT:</span>{' '}
                      <span className="text-gray-700">Burst Time</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">CT:</span>{' '}
                      <span className="text-gray-700">Completion Time</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">TAT:</span>{' '}
                      <span className="text-gray-700">Turnaround Time</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">WT:</span>{' '}
                      <span className="text-gray-700">Waiting Time</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-8 text-center">
          <a
            href="/"
            className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white rounded-full font-medium transition hover:scale-105 text-sm sm:text-base"
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Portfolio
          </a>
        </div>
      </div>
    </div>
  );
}
