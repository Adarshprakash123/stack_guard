import {
  AlertTriangle,
  Database,
  KeyRound,
  Users,
  UserX,
  UserRoundCheck,
} from "lucide-react";

const items: { icon: typeof Database; label: string; value: string }[] = [
  { icon: Database, label: "Monitored tokens", value: "4,657" },
  { icon: KeyRound, label: "Total NHIs", value: "1,560" },
  { icon: Users, label: "Total users", value: "20" },
  { icon: AlertTriangle, label: "Total secrets", value: "17" },
  { icon: AlertTriangle, label: "Secrets exposed", value: "17" },
  { icon: UserRoundCheck, label: "Total active users", value: "20" },
  { icon: UserX, label: "Ex employee access", value: "20" },
];

export function QuickSummary() {
  return (
    <div className="flex h-full min-h-[420px] flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-5 xl:min-h-0">
      <h3 className="text-[15px] font-semibold text-gray-900">Quick summary</h3>
      <ul className="mt-4 flex-1 divide-y divide-gray-100">
        {items.map(({ icon: Icon, label, value }) => (
          <li key={label} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-gray-50 text-gray-500">
              <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm leading-5 text-gray-700">{label}</p>
              <p className="mt-1 text-[17px] font-semibold leading-none tabular-nums text-gray-900">
                {value}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
