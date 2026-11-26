import { Clock, Settings, CheckCircle2 } from "lucide-react";

export default function StatusStepper({ status }: { status: number }) {
  const progressWidth = status === 1 ? "0%" : status === 2 ? "50%" : "100%";
  const lineColor = status === 3 ? "bg-emerald-600" : "bg-blue-600";

  const steps = [
    { step: 1, label: "Diterima", icon: Clock },
    { step: 2, label: "Diproses", icon: Settings },
    { step: 3, label: "Selesai", icon: CheckCircle2 },
  ];

  return (
    <div className="max-w-xl mx-auto my-10 relative">
      {/* Background Line */}
      <div className="absolute top-[22px] left-0 right-0 h-[3px] bg-slate-200 z-0" />
      {/* Active Progress Line */}
      <div
        className={`absolute top-[22px] left-0 h-[3px] transition-all duration-500 z-0 ${lineColor}`}
        style={{ width: progressWidth }}
      />

      <div className="flex justify-between items-center relative z-10">
        {steps.map(({ step, label, icon: Icon }) => {
          const isCompletedSuccess = status === 3 && step === 3;
          const isActive = step <= status;

          let dotStyle = "bg-slate-50 border-slate-300 text-slate-400";
          let labelStyle = "text-slate-400";

          if (isCompletedSuccess) {
            dotStyle =
              "bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-200";
            labelStyle = "text-emerald-600 font-bold";
          } else if (isActive) {
            dotStyle =
              "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-200";
            labelStyle = "text-blue-600 font-bold";
          }

          return (
            <div key={step} className="flex flex-col items-center">
              <div
                className={`w-11 h-11 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${dotStyle}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-xs mt-2 ${labelStyle}`}>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
