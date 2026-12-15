import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  BellRing,
  CheckCircle2,
  MapPin,
  PhoneCall,
  RefreshCw,
} from 'lucide-react';
import { publicHealthService } from '../../services/publicHealthService';
import {
  AshaTaskOut,
  OutbreakDashboardOut,
  TeleconsultQueueOut,
} from '../../types/publicHealth';

interface PublicHealthOpsPanelProps {
  token: string;
}

export const PublicHealthOpsPanel: React.FC<PublicHealthOpsPanelProps> = ({ token }) => {
  const [ashaTasks, setAshaTasks] = useState<AshaTaskOut[]>([]);
  const [teleQueue, setTeleQueue] = useState<TeleconsultQueueOut[]>([]);
  const [outbreak, setOutbreak] = useState<OutbreakDashboardOut | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [busyTaskId, setBusyTaskId] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [tasksRes, queueRes, outbreakRes] = await Promise.allSettled([
        publicHealthService.listAshaTasks(token),
        publicHealthService.listTeleconsultQueue(token),
        publicHealthService.getOutbreakAlerts(token),
      ]);
      if (tasksRes.status === 'fulfilled' && Array.isArray(tasksRes.value)) {
        setAshaTasks(tasksRes.value);
      }
      if (queueRes.status === 'fulfilled' && Array.isArray(queueRes.value)) {
        setTeleQueue(queueRes.value);
      }
      if (
        outbreakRes.status === 'fulfilled' &&
        outbreakRes.value &&
        Array.isArray(outbreakRes.value.cluster_alerts)
      ) {
        setOutbreak(outbreakRes.value);
      }
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleCompleteTask = async (taskId: string) => {
    setBusyTaskId(taskId);
    try {
      const updated = await publicHealthService.completeAshaTask(taskId, token);
      setAshaTasks((prev) => prev.map((t) => (t.task_id === taskId ? updated : t)));
    } finally {
      setBusyTaskId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Village Outbreak & Cluster Alerts (Health Officials / Block Admin) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-red-700" aria-hidden="true" />
            <h3 className="text-base font-extrabold text-slate-900">
              Village Outbreak & Cluster Surveillance (48h Window)
            </h3>
          </div>
          <button
            type="button"
            onClick={() => void loadAll()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Refresh</span>
          </button>
        </div>

        {outbreak && outbreak.cluster_alerts.length > 0 ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {outbreak.cluster_alerts.map((alert, i) => (
              <div
                key={`${alert.village_location}-${i}`}
                className={`rounded-xl border-2 p-3.5 text-xs ${
                  alert.severity === 'CRITICAL'
                    ? 'border-red-500 bg-red-50 text-red-950'
                    : 'border-amber-400 bg-amber-50 text-amber-950'
                }`}
              >
                <div className="flex items-center justify-between font-extrabold">
                  <span className="inline-flex items-center gap-1.5">
                    <AlertOctagon className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {alert.severity}: {alert.cluster_name}
                    </span>
                  </span>
                  <span>{alert.case_count} cases</span>
                </div>
                <p className="mt-1 font-semibold">{alert.summary}</p>
                <div className="mt-1 text-[11px] opacity-90">
                  Top symptoms: {alert.matching_symptoms.join(', ')}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-xs font-medium text-slate-600">
            No village symptom clusters detected in the last 48 hours.
          </p>
        )}

        {outbreak && outbreak.village_breakdown.length > 0 && (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-slate-600 uppercase">
                <tr>
                  <th className="py-2 pr-3">Village</th>
                  <th className="py-2 pr-3">Total</th>
                  <th className="py-2 pr-3 text-red-700">Red</th>
                  <th className="py-2 pr-3 text-amber-700">Yellow</th>
                  <th className="py-2 pr-3 text-emerald-700">Green</th>
                  <th className="py-2">Top Symptoms</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {outbreak.village_breakdown.map((row) => (
                  <tr key={row.village_location}>
                    <td className="py-2 pr-3 font-bold text-slate-900">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                        {row.village_location}
                      </span>
                    </td>
                    <td className="py-2 pr-3 font-semibold">{row.total_screenings}</td>
                    <td className="py-2 pr-3 font-bold text-red-700">{row.red_count}</td>
                    <td className="py-2 pr-3 font-bold text-amber-700">{row.yellow_count}</td>
                    <td className="py-2 pr-3 font-bold text-emerald-700">{row.green_count}</td>
                    <td className="py-2 text-slate-700">{row.top_symptoms.join(', ') || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 2. ASHA Worker Follow-Up Checklist & Teleconsultation Queue */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <BellRing className="h-5 w-5 text-amber-700" aria-hidden="true" />
            <h3 className="text-base font-extrabold text-slate-900">
              ASHA Worker Follow-Up Checklist ({ashaTasks.filter((t) => t.status === 'pending').length}{' '}
              pending)
            </h3>
          </div>

          <div className="mt-3 space-y-2.5">
            {ashaTasks.length === 0 ? (
              <p className="text-xs text-slate-600">
                Yellow/Red screenings automatically schedule ASHA follow-up tasks here.
              </p>
            ) : (
              ashaTasks.map((task) => (
                <div
                  key={task.task_id}
                  className={`rounded-xl border p-3 text-xs ${
                    task.status === 'completed'
                      ? 'border-slate-200 bg-slate-50 opacity-75'
                      : task.is_overdue || task.risk_tier === 'RED'
                        ? 'border-red-300 bg-red-50/70'
                        : 'border-amber-300 bg-amber-50/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-slate-900">
                      {task.patient_name} ({task.patient_code}) · {task.village_location}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold ${
                        task.risk_tier === 'RED'
                          ? 'bg-red-200 text-red-950'
                          : 'bg-amber-200 text-amber-950'
                      }`}
                    >
                      {task.risk_tier}
                    </span>
                  </div>
                  <div className="mt-1 text-slate-700">
                    Due: {new Date(task.due_at).toLocaleString()} {task.is_overdue ? '· OVERDUE' : ''}
                  </div>
                  {task.supply_checklist.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {task.supply_checklist.map((s, idx) => (
                        <span
                          key={idx}
                          className="rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-800 ring-1 ring-slate-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-2 flex justify-end">
                    {task.status === 'completed' ? (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Completed
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={busyTaskId === task.task_id}
                        onClick={() => void handleCompleteTask(task.task_id)}
                        className="rounded-lg bg-teal-700 px-3 py-1 text-[11px] font-bold text-white hover:bg-teal-800"
                      >
                        {busyTaskId === task.task_id ? 'Saving...' : 'Mark Completed'}
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <PhoneCall className="h-5 w-5 text-teal-700" aria-hidden="true" />
            <h3 className="text-base font-extrabold text-slate-900">
              PHC Teleconsultation Queue ({teleQueue.length})
            </h3>
          </div>

          <div className="mt-3 space-y-2.5">
            {teleQueue.length === 0 ? (
              <p className="text-xs text-slate-600">
                Yellow/Red cases pushed via “Push to Teleconsult Queue” appear here for the remote doctor.
              </p>
            ) : (
              teleQueue.map((item) => (
                <div
                  key={item.queue_id}
                  className="rounded-xl border border-teal-200 bg-teal-50/50 p-3 text-xs"
                >
                  <div className="flex items-center justify-between font-extrabold text-slate-900">
                    <span>
                      {item.patient_name} ({item.patient_code}) · {item.village_location}
                    </span>
                    <span className="rounded bg-teal-100 px-2 py-0.5 text-[10px] text-teal-900 uppercase">
                      {item.risk_tier} · {item.status}
                    </span>
                  </div>
                  <p className="mt-1 text-slate-800">
                    <strong>S:</strong> {item.soap_note.subjective}
                  </p>
                  <p className="mt-0.5 text-slate-700">
                    <strong>O:</strong> {item.soap_note.objective_vitals}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
