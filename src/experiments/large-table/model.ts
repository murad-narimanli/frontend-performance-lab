import { rows } from "../../data";

export function getLargeTableBaseline() {
  return {
    rowCount: rows.length,
    renderStrategy: "full-table-render"
  };
}

