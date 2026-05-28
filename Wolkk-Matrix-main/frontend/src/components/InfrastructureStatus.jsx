import React from "react";

const services = [
  {
    name: "BigQuery Analytics",
    status: "Operational",
  },
  {
    name: "AI Intelligence Engine",
    status: "Healthy",
  },
  {
    name: "Billing Sync Service",
    status: "Degraded",
  },
];

export default function InfrastructureStatus() {
  return (
    <div className="rounded-3xl border border-white/10 bg-black/30 backdrop-blur-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">
          Infrastructure Status
        </h2>

        <div className="text-xs text-emerald-400">
          LIVE MONITORING
        </div>
      </div>

      <div className="space-y-4">
        {services.map((service, index) => (
          <div
            key={index}
            className="flex items-center justify-between border border-white/10 rounded-2xl px-4 py-3"
          >
            <div className="text-white">
              {service.name}
            </div>

            <div
              className={`text-sm px-3 py-1 rounded-full ${
                service.status === "Operational"
                  ? "bg-green-500/20 text-green-300"
                  : service.status === "Healthy"
                  ? "bg-cyan-500/20 text-cyan-300"
                  : "bg-yellow-500/20 text-yellow-300"
              }`}
            >
              {service.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}