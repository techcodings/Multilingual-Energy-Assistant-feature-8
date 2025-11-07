import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useAppStore } from "../store/useAppStore";

export default function ChartsPanel() {
  const { charts } = useAppStore();

  if (!charts?.length)
    return (
      <div className="card text-[#caff37]/90 text-center py-4 border border-[#baff37]/30 rounded-lg bg-[#071307]/70 shadow-[0_0_12px_rgba(186,255,55,0.1)]">
        No charts yet. Ask something like:{" "}
        <span className="font-semibold text-[#eaff91]">
          “EV load profile today?”
        </span>
      </div>
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {charts.map((ch) => (
        <div
          className="card bg-[#061106]/85 border border-lime-400/20 rounded-xl p-3 shadow-[0_0_15px_rgba(150,255,80,0.12)] transition-all hover:shadow-[0_0_25px_rgba(150,255,80,0.25)]"
          key={ch.id}
        >
          <div className="font-semibold mb-2 capitalize text-[#caff37] flex items-center justify-between">
            {ch.id}
            <span className="text-xs text-[#aaff84]/70">{ch.type}</span>
          </div>

          <ResponsiveContainer width="100%" height={260}>
            {ch.type === "bar" ? (
              <BarChart data={ch.data}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(200,255,200,0.15)"
                />
                <XAxis dataKey={ch.xKey} stroke="#baff84" />
                <YAxis stroke="#baff84" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0e1a0a",
                    border: "1px solid #baff37",
                    color: "#eaffd9",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#caff37" }}
                />
                <defs>
                  <linearGradient id="barWhite" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity={0.95} />
                    <stop offset="100%" stopColor="#dddddd" stopOpacity={0.8} />
                  </linearGradient>
                </defs>
                <Bar
                  dataKey={ch.yKey}
                  fill="url(#barWhite)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            ) : (
              <LineChart data={ch.data}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(200,255,200,0.15)"
                />
                <XAxis dataKey={ch.xKey} stroke="#baff84" />
                <YAxis stroke="#baff84" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0e1a0a",
                    border: "1px solid #baff37",
                    color: "#eaffd9",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#caff37" }}
                />
                <Line
                  type="monotone"
                  dataKey={ch.yKey}
                  stroke="#baff37"
                  strokeWidth={3}
                  dot={{ fill: "#eaff91", r: 4 }}
                  activeDot={{ r: 6, stroke: "#eaff91", strokeWidth: 2 }}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      ))}
    </div>
  );
}
