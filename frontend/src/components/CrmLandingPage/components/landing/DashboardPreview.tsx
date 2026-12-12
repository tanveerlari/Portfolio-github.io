import { useState } from "react";
import logoImg from "../../../CmsFrontend/app/icon.png";

import {
  LayoutDashboard,
  Users,
  UserRound,
  WalletCards,
  BarChart3,
  MessageCircle,
  Share2,
  CalendarDays,
  LogOut,
  Menu,
  Bell,
  CircleUserRound,
  Eye,
  Trash2,
  ChevronDown,
  Download,
  Plus,
  Copy,
  Search,
  Calendar,
  Columns3,
} from "lucide-react";

type NavItem = {
  label: string;
  icon: React.ElementType;
};

type Lead = {
  no: number;
  name: string;
  contact: string;
  email: string;
  source: string;
  stage: "Followup" | "Interested" | "New";
  assigned: string;
  created: string;
};

const navItems: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Staff Management", icon: UserRound },
  { label: "All Leads", icon: Users },
  { label: "Finance", icon: WalletCards },
  { label: "Reports", icon: BarChart3 },
  { label: "WhatsApp", icon: MessageCircle },
  { label: "Lead Distribution", icon: Share2 },
  { label: "Attendance", icon: CalendarDays },
];

const leadsList: Lead[] = [
  { no: 143, name: "John Smith", contact: "8888888888", email: "john@company.com", source: "Manual Entry", stage: "Followup", assigned: "CRM_Admin", created: "9/7/2026" },
  { no: 142, name: "Sarah Wilson", contact: "3434343434", email: "sarah@company.com", source: "Website", stage: "Interested", assigned: "CRM_Admin", created: "9/7/2026" },
  { no: 141, name: "Michael Brown", contact: "9876543210", email: "michael@meta.com", source: "Meta Ads", stage: "New", assigned: "Ashish", created: "9/4/2026" },
  { no: 140, name: "Emily Davis", contact: "9123456780", email: "emily@meta.com", source: "Meta Ads", stage: "New", assigned: "CRM_Admin", created: "9/4/2026" },
  { no: 139, name: "David Miller", contact: "9988776655", email: "david@company.com", source: "Google Ads", stage: "Followup", assigned: "Rahul", created: "9/4/2026" },
  { no: 138, name: "Jessica Taylor", contact: "9090909090", email: "jessica@company.com", source: "Referral", stage: "Interested", assigned: "abc", created: "9/3/2026" },
  { no: 137, name: "Robert Anderson", contact: "9876501234", email: "robert@company.com", source: "Website", stage: "New", assigned: "Rahul", created: "9/3/2026" },
  { no: 136, name: "Sophia Martin", contact: "8765432109", email: "sophia@company.com", source: "Instagram", stage: "Followup", assigned: "Ashish", created: "9/2/2026" },
];

const stageStyles = {
  Followup: "bg-amber-100 text-amber-600 border border-amber-100",
  Interested: "bg-emerald-100 text-emerald-600 border border-emerald-100",
  New: "bg-slate-100 text-slate-600 border border-slate-100",
};

function SidebarContent({
  active,
  setActive,
}: {
  active: string;
  setActive: (value: string) => void;
}) {
  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-[68px] shrink-0 items-center border-b border-slate-100 px-5">
        <div className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoImg}
            alt="Kaizennic logo"
            className="h-8 w-8 shrink-0 object-contain"
          />

          <span className="whitespace-nowrap text-[14px] font-bold text-slate-800">
            Kaizennic CRM
          </span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-5">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;

            // Only All Leads is clickable
            const isClickable = item.label === "All Leads";
            const isActive = active === item.label;

            return (
              <button
                key={item.label}
                type="button"
                disabled={!isClickable}
                onClick={() => {
                  if (isClickable) {
                    setActive(item.label);
                  }
                }}
                className={`
                  group
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-xl
                  px-3
                  py-2.5
                  text-left
                  text-[13px]
                  font-medium
                  transition-all
                  duration-200

                  ${
                    isActive && isClickable
                      ? "bg-blue-50 text-blue-600 shadow-sm"
                      : "text-slate-500"
                  }

                  ${
                    isClickable
                      ? "cursor-pointer hover:bg-blue-50/60 hover:text-blue-600"
                      : "cursor-default"
                  }
                `}
              >
                <Icon
                  className={`
                    h-[17px]
                    w-[17px]
                    shrink-0
                    transition-transform
                    duration-200

                    ${
                      isActive && isClickable
                        ? "text-blue-600"
                        : "text-slate-400"
                    }

                    ${isClickable ? "group-hover:scale-105" : ""}
                  `}
                />

                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Logout */}
      <div className="shrink-0 border-t border-slate-100 p-4">
        <button
          type="button"
          disabled
          className="flex w-full cursor-default items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-rose-500"
        >
          <LogOut className="h-[17px] w-[17px]" />

          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}

function FilterButton({
  children,
  wide = false,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <button
      type="button"
      className={`
        inline-flex h-10 shrink-0 items-center justify-between gap-3
        rounded-xl border border-slate-200 bg-white px-3.5
        text-[12px] font-medium text-slate-500 shadow-sm
        transition-all duration-200 hover:border-blue-200
        hover:bg-blue-50/30 hover:text-slate-700
        ${wide ? "min-w-[130px]" : "min-w-[105px]"}
      `}
    >
      {children}
      <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
    </button>
  );
}

function MobileFilterButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`flex h-7 shrink-0 items-center justify-between gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-[10px] font-medium text-slate-600 shadow-sm ${className}`}
    >
      <span className="truncate">{children}</span>
      <ChevronDown className="h-3 w-3 shrink-0 text-slate-400" />
    </button>
  );
}

function AllLeadsTable({
  mobile = false,
  hoveredLead,
  setHoveredLead,
}: {
  mobile?: boolean;
  hoveredLead: number | null;
  setHoveredLead: (value: number | null) => void;
}) {
  return (
    <div
      className={
        mobile
          ? "overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
          : "h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.05)]"
      }
    >
      <div className="h-full w-full overflow-auto">
        <table className="w-full table-fixed border-collapse">
          <colgroup>
            {mobile && <col style={{ width: "24px" }} />}
            <col style={{ width: mobile ? "42px" : "52px" }} />
            <col style={{ width: mobile ? "68px" : "90px" }} />
            <col style={{ width: mobile ? "46px" : "58px" }} />
            <col style={{ width: mobile ? "56px" : "72px" }} />
            <col style={{ width: mobile ? "70px" : "88px" }} />
            <col style={{ width: mobile ? "95px" : "130px" }} />
            <col style={{ width: mobile ? "60px" : "78px" }} />
            <col style={{ width: mobile ? "55px" : "70px" }} />
            <col style={{ width: mobile ? "60px" : "78px" }} />
          </colgroup>

          <thead className="sticky top-0 z-10">
            <tr className="bg-gradient-to-r from-blue-600 to-blue-500">
              {mobile && (
                <th className="px-1 py-1.5 text-center text-[9px] font-bold text-white">
                  <input type="checkbox" className="h-3 w-3 rounded border-white accent-blue-600" />
                </th>
              )}
              <th className="truncate px-1.5 py-1.5 text-left text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-white">Lead No.</th>
              <th className="truncate px-1.5 py-1.5 text-left text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-white">Name</th>
              <th className="truncate px-1.5 py-1.5 text-left text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-white">Actions</th>
              <th className="truncate px-1.5 py-1.5 text-left text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-white">Created</th>
              <th className="truncate px-1.5 py-1.5 text-left text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-white">Contact</th>
              <th className="truncate px-1.5 py-1.5 text-left text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-white">Email</th>
              <th className="truncate px-1.5 py-1.5 text-left text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-white">Source</th>
              <th className="truncate px-1.5 py-1.5 text-left text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-white">Stage</th>
              <th className="truncate px-1.5 py-1.5 text-left text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-white">Assigned</th>
            </tr>
          </thead>

          <tbody>
            {leadsList.map((lead, index) => {
              const isHovered = hoveredLead === lead.no;

              return (
                <tr
                  key={lead.no}
                  onMouseEnter={() => setHoveredLead(lead.no)}
                  onMouseLeave={() => setHoveredLead(null)}
                  className={`
                    group border-b border-slate-100 transition-all duration-150 last:border-b-0
                    ${isHovered ? "relative z-[2] bg-white shadow-sm" : index % 2 === 0 ? "bg-blue-50/20" : "bg-white"}
                  `}
                >
                  {mobile && (
                    <td className="px-1 py-1 text-center">
                      <input type="checkbox" className="h-3 w-3 rounded border-slate-300 accent-blue-600" />
                    </td>
                  )}

                  <td className="truncate px-1.5 py-1 sm:py-2.5 text-[9.5px] sm:text-[11px] font-semibold text-blue-600">
                    {lead.no}
                  </td>

                  <td className="px-1.5 py-1 sm:py-2.5 text-[9.5px] sm:text-[11px] font-medium text-slate-700">
                    <span className="block truncate">{lead.name}</span>
                  </td>

                  <td className="px-1.5 py-1 sm:py-2.5">
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <button
                        type="button"
                        aria-label={`View ${lead.name}`}
                        className="flex h-4 w-4 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded bg-indigo-500 text-white shadow-sm transition-all duration-200 hover:scale-110"
                      >
                        <Eye className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${lead.name}`}
                        className="flex h-4 w-4 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded bg-rose-500 text-white shadow-sm transition-all duration-200 hover:scale-110"
                      >
                        <Trash2 className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                      </button>
                    </div>
                  </td>

                  <td className="truncate px-1.5 py-1 sm:py-2.5 text-[9.5px] sm:text-[11px] text-slate-500">
                    {lead.created}
                  </td>

                  <td className="px-1.5 py-1 sm:py-2.5">
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <span className="truncate text-[9.5px] sm:text-[11px] font-medium text-blue-600">{lead.contact}</span>
                      <button type="button" className="shrink-0 text-blue-500 transition-all hover:scale-110">
                        <Copy className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                      </button>
                    </div>
                  </td>

                  <td className="px-1.5 py-1 sm:py-2.5 text-[9.5px] sm:text-[11px] text-slate-500">
                    <span className="block truncate">{lead.email}</span>
                  </td>

                  <td className="truncate px-1.5 py-1 sm:py-2.5 text-[9.5px] sm:text-[11px] text-slate-500">
                    {lead.source}
                  </td>

                  <td className="px-1.5 py-1 sm:py-2.5">
                    <span className={`inline-flex truncate rounded-full px-1.5 py-0.5 text-[8px] sm:text-[10px] font-semibold ${stageStyles[lead.stage]}`}>
                      {lead.stage}
                    </span>
                  </td>

                  <td className="truncate px-1.5 py-1 sm:py-2.5 text-[9.5px] sm:text-[11px] text-slate-500">
                    {lead.assigned}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AllLeadsPage() {
  const [hoveredLead, setHoveredLead] = useState<number | null>(null);

  return (
    <div className="h-full min-h-0 overflow-y-auto bg-[#f8fafc]">
      {/* ================= COMPACT MOBILE VIEW (Fits perfectly in phone box) ================= */}
      <div className="block px-2 pb-3 pt-2 md:hidden">
        <div className="px-1 space-y-1.5">
          {/* Header Row */}
          <div className="flex items-center justify-between gap-1.5">
            <h2 className="text-[18px] font-extrabold tracking-tight text-slate-900">
              All Leads
            </h2>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                className="flex h-7 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-[10px] font-bold text-blue-600 shadow-sm"
              >
                <Columns3 className="h-3 w-3" />
                <span>12/12</span>
              </button>

              <button
                type="button"
                className="flex h-7 items-center gap-1 rounded-lg bg-emerald-400 px-2 text-[10px] font-bold text-slate-900 shadow-sm"
              >
                <Download className="h-3 w-3" />
                Excel
              </button>

              <button
                type="button"
                className="flex h-7 items-center gap-1 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-2 text-[10px] font-bold text-white shadow-sm"
              >
                <Plus className="h-3 w-3" />
                <span>Add</span>
              </button>
            </div>
          </div>

          {/* Search & Date */}
          <div className="grid grid-cols-[1fr_0.9fr] gap-1.5">
            <div className="flex h-7 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 shadow-sm">
              <Search className="h-3 w-3 shrink-0 text-slate-400" />
              <span className="truncate text-[10px] text-slate-400">
                Type [/] to search
              </span>
            </div>

            <div className="flex h-7 items-center justify-between rounded-lg border border-slate-200 bg-white px-2 shadow-sm">
              <span className="text-[10px] text-slate-500">----------, ----</span>
              <Calendar className="h-3 w-3 text-slate-500" />
            </div>
          </div>

          {/* Column Add */}
          <div className="flex gap-1.5">
            <div className="flex h-7 flex-1 items-center rounded-lg border border-slate-200 bg-white px-2 text-[10px] text-slate-400 shadow-sm">
              New column (e.g. City)
            </div>
            <button
              type="button"
              className="h-7 shrink-0 rounded-lg bg-slate-500 px-2.5 text-[10px] font-semibold text-white"
            >
              Add Column
            </button>
          </div>

          {/* Filters Grid */}
          <div className="grid grid-cols-3 gap-1">
            <MobileFilterButton>All Stages</MobileFilterButton>
            <MobileFilterButton>All Sources</MobileFilterButton>
            <MobileFilterButton>All Staff</MobileFilterButton>
          </div>

          {/* Sort & Dates Row */}
          <div className="grid grid-cols-2 gap-1.5">
            <div className="flex h-7 items-center justify-between rounded-lg border border-slate-200 bg-white px-2 text-[10px] text-slate-600 shadow-sm">
              <span className="truncate">Sort: Newest</span>
              <ChevronDown className="h-3 w-3 text-slate-400 shrink-0" />
            </div>

            <div className="flex items-center gap-1">
              <div className="flex h-7 flex-1 items-center justify-between rounded-lg border border-slate-200 bg-white px-1.5 text-[9.5px] text-slate-500">
                <span>dd-mm-yy</span>
                <Calendar className="h-3 w-3 shrink-0" />
              </div>
              <button
                type="button"
                className="h-7 shrink-0 rounded-lg bg-slate-900 px-2 text-[10px] font-semibold text-white"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mt-2">
          <AllLeadsTable
            mobile
            hoveredLead={hoveredLead}
            setHoveredLead={setHoveredLead}
          />
        </div>

        {/* Compact Mobile Pagination */}
        <div className="mt-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
          <div className="flex items-center justify-between text-[10px] text-slate-600">
            <span>Page 1 of 8</span>
            <span>Total: 147</span>
            <div className="flex items-center gap-1">
              <button type="button" className="rounded border border-slate-200 px-1.5 py-0.5 text-[10px]">Prev</button>
              <button type="button" className="rounded bg-blue-600 px-2 py-0.5 text-[10px] text-white">1</button>
              <button type="button" className="rounded border border-slate-200 px-1.5 py-0.5 text-[10px]">Next</button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= DESKTOP / TABLET (ORIGINAL UNTOUCHED LAPTOP VIEW) ================= */}
      <div className="hidden h-full min-h-0 flex-col md:flex">
        <div className="shrink-0 px-5 pb-5 pt-7 sm:px-7 lg:px-8">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
            <div>
              <h2 className="text-[22px] font-extrabold tracking-tight text-slate-800 sm:text-[24px]">
                All Leads
              </h2>
              <p className="mt-1 text-[13px] text-slate-400">
                Manage and track all your customer leads
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              {/* 3D Export Excel */}
              <button
                type="button"
                className="
                  inline-flex h-10 items-center gap-2 rounded-xl
                  border border-emerald-300/70 border-b-[3px] border-b-emerald-700
                  bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-600
                  px-4 text-[12px] font-semibold text-white
                  shadow-[0_6px_14px_rgba(16,185,129,0.35),inset_0_1px_1px_rgba(255,255,255,0.5)]
                  transition-all duration-150
                  hover:brightness-105
                  active:translate-y-[2px] active:border-b-[1px]
                  active:shadow-[0_2px_6px_rgba(16,185,129,0.30),inset_0_1px_1px_rgba(255,255,255,0.35)]
                "
              >
                <Download className="h-4 w-4" />
                Export Excel
              </button>

              {/* 3D Add New Lead */}
              <button
                type="button"
                className="
                  inline-flex h-10 items-center gap-2 rounded-xl
                  border border-blue-300/70 border-b-[3px] border-b-blue-800
                  bg-gradient-to-b from-blue-400 via-blue-500 to-blue-600
                  px-4 text-[12px] font-semibold text-white
                  shadow-[0_6px_14px_rgba(37,99,235,0.40),inset_0_1px_1px_rgba(255,255,255,0.5)]
                  transition-all duration-150
                  hover:brightness-105
                  active:translate-y-[2px] active:border-b-[1px]
                  active:shadow-[0_2px_6px_rgba(37,99,235,0.35),inset_0_1px_1px_rgba(255,255,255,0.35)]
                "
              >
                <Plus className="h-4 w-4" />
                Add New Lead
              </button>
            </div>
          </div>

          <div className="mt-5 flex min-w-0 gap-2 overflow-x-auto pb-1">
            <FilterButton>All Stages</FilterButton>
            <FilterButton>All Sources</FilterButton>
            <FilterButton>All Staff</FilterButton>
            <FilterButton wide>Sort: Newest</FilterButton>

            <button
              type="button"
              className="h-10 shrink-0 rounded-xl bg-slate-900 px-4 text-[12px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-md"
            >
              Clear all
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 px-5 pb-6 sm:px-7 lg:px-8">
          <AllLeadsTable
            hoveredLead={hoveredLead}
            setHoveredLead={setHoveredLead}
          />
        </div>
      </div>
    </div>
  );
}

export default function DashboardPreview() {
  // All Leads is the only active/clickable page
  const [active, setActive] = useState("All Leads");

  return (
    <div className="relative flex h-full w-full min-w-0 overflow-hidden bg-white text-slate-800">
      {/* Laptop / Desktop Sidebar (Original Untouched) */}
      <aside className="hidden h-full w-[136px] shrink-0 border-r border-slate-100 bg-white md:block md:w-[168px] lg:w-[185px] xl:w-[205px]">
        <SidebarContent active={active} setActive={setActive} />
      </aside>

      {/* Main Content */}
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden bg-[#f8fafc]">
        {/* Top Bar (mobile) */}
        <div className="md:hidden">
          <div className="flex h-[52px] shrink-0 items-center justify-between border-b border-slate-100 bg-white px-3">
            <button
              type="button"
              disabled
              className="flex h-8 w-8 cursor-default items-center justify-center rounded-lg border border-slate-200 text-slate-700"
            >
              <Menu className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled
                className="relative flex h-8 w-8 items-center justify-center text-slate-800"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white">
                  22
                </span>
              </button>

              <button
                type="button"
                disabled
                className="flex h-8 w-8 items-center justify-center text-slate-700"
              >
                <CircleUserRound className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Top Bar (desktop original untouched) */}
        <div className="hidden h-[68px] shrink-0 items-center justify-between border-b border-slate-100 bg-white px-5 sm:px-6 md:flex">
          <button
            type="button"
            disabled
            className="flex h-9 w-9 cursor-default items-center justify-center rounded-lg text-slate-400"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled
              className="relative flex h-9 w-9 cursor-default items-center justify-center rounded-full text-slate-500 hover:bg-slate-50"
            >
              <Bell className="h-[18px] w-[18px]" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>
          </div>
        </div>

        {/* Main Page */}
        <div className="min-h-0 flex-1 overflow-hidden">
          {active === "All Leads" ? (
            <AllLeadsPage />
          ) : (
            <div className="flex h-full items-center justify-center bg-[#f8fafc]">
              <div className="text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <LayoutDashboard className="h-5 w-5" />
                </div>

                <h3 className="text-lg font-bold text-slate-800">{active}</h3>

                <p className="mt-1 text-sm text-slate-400">Dashboard preview</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}