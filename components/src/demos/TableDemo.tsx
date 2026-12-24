import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "../components";

interface OrderRow {
  id: string;
  customer: string;
  amount: number;
  status: "已付款" | "待处理" | "已发货" | "已取消";
  date: string;
}

const statusClass: Record<OrderRow["status"], string> = {
  已付款: "status-pill--paid",
  待处理: "status-pill--pending",
  已发货: "status-pill--shipped",
  已取消: "status-pill--cancelled",
};

const rows: OrderRow[] = [
  { id: "AT-2401", customer: "林间书店", amount: 12800, status: "已付款", date: "2026-12-18" },
  { id: "AT-2402", customer: "山岚咖啡", amount: 4260, status: "已发货", date: "2026-12-19" },
  { id: "AT-2403", customer: "青禾工作室", amount: 23800, status: "待处理", date: "2026-12-19" },
  { id: "AT-2404", customer: "北岸设计", amount: 6800, status: "已付款", date: "2026-12-20" },
  { id: "AT-2405", customer: "云杉教育", amount: 15900, status: "已取消", date: "2026-12-20" },
  { id: "AT-2406", customer: "白塔影像", amount: 3120, status: "已发货", date: "2026-12-21" },
  { id: "AT-2407", customer: "拾光花艺", amount: 8750, status: "待处理", date: "2026-12-21" },
  { id: "AT-2408", customer: "远山户外", amount: 19400, status: "已付款", date: "2026-12-22" },
  { id: "AT-2409", customer: "一页纸传媒", amount: 5400, status: "已发货", date: "2026-12-23" },
];

const columns: ColumnDef<OrderRow, any>[] = [
  {
    accessorKey: "id",
    header: "订单号",
    cell: ({ getValue }) => <span className="mono-cell">{getValue<string>()}</span>,
  },
  { accessorKey: "customer", header: "客户" },
  {
    accessorKey: "amount",
    header: "金额（元）",
    cell: ({ getValue }) => (
      <span className="num-cell">{getValue<number>().toLocaleString("zh-CN")}</span>
    ),
  },
  {
    accessorKey: "status",
    header: "状态",
    cell: ({ getValue }) => {
      const value = getValue<OrderRow["status"]>();
      return <span className={`status-pill ${statusClass[value]}`}>{value}</span>;
    },
  },
  {
    accessorKey: "date",
    header: "日期",
    cell: ({ getValue }) => <span className="mono-cell">{getValue<string>()}</span>,
  },
];

export function TableDemo() {
  return (
    <DataTable
      data={rows}
      columns={columns}
      pageSize={5}
      initialSorting={[{ id: "amount", desc: true }]}
      searchPlaceholder="搜索订单号、客户或状态"
      ariaLabel="示例订单表格"
    />
  );
}
