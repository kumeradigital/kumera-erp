import { PosShell } from "@/modules/pos/pos-shell";
import { PayrollApp } from "@/modules/payroll/payroll-app";
import { getPayrollPageData } from "@/modules/payroll/data";
import { requireModule } from "@/server/saas/access";

export default async function PayrollPage({
  searchParams,
}: {
  searchParams: Promise<{ mes?: string }>;
}) {
  await requireModule("payroll");
  const { mes } = await searchParams;
  const currentMonth = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Santiago", year: "numeric", month: "2-digit",
  }).format(new Date());
  const previousMonth = new Date(`${currentMonth}-01T00:00:00Z`);
  previousMonth.setUTCMonth(previousMonth.getUTCMonth() - 1);
  const month = typeof mes === "string" && /^20\d{2}-(0[1-9]|1[0-2])$/.test(mes)
    ? mes
    : previousMonth.toISOString().slice(0, 7);
  const data = await getPayrollPageData(`${month}-01`);
  return (
    <PosShell active="payroll">
      <form className="no-print mx-auto flex max-w-7xl items-center gap-3 px-4 pt-4">
        <label htmlFor="payroll-month">Período</label>
        <input id="payroll-month" name="mes" type="month" defaultValue={month} />
        <button type="submit">Ver mes</button>
      </form>
      <PayrollApp key={month} data={data} />
    </PosShell>
  );
}
