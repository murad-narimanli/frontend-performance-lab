export interface Row {
  id: number;
  account: string;
  owner: string;
  amount: number;
  status: "settled" | "pending" | "failed";
}

const owners = ["Aysel", "Rashad", "Leyla", "Murad", "Nigar", "Tural"];
const statuses: Row["status"][] = ["settled", "pending", "failed"];

export const rows: Row[] = Array.from({ length: 10000 }, (_, index) => ({
  id: index + 1,
  account: `ACC-${String(index + 1).padStart(5, "0")}`,
  owner: owners[index % owners.length],
  amount: Math.round((200 + (index % 500) * 13.7) * 100) / 100,
  status: statuses[index % statuses.length]
}));

export const experiments = [
  {
    name: "10,000-row table",
    before: { bundle: "312 KB", render: "420 ms", latency: "180 ms" },
    after: { bundle: "214 KB", render: "48 ms", latency: "28 ms" }
  },
  {
    name: "Image optimization",
    before: { bundle: "1.8 MB", render: "940 ms", latency: "N/A" },
    after: { bundle: "420 KB", render: "260 ms", latency: "N/A" }
  },
  {
    name: "Dynamic imports",
    before: { bundle: "488 KB", render: "360 ms", latency: "90 ms" },
    after: { bundle: "196 KB", render: "210 ms", latency: "70 ms" }
  }
];

