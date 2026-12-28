import { Briefcase, Persons, Gear, CirclePlus, LayoutSideContent, LayoutCellsLarge } from "@gravity-ui/icons";
import { Button, Drawer } from "@heroui/react";
import Link from "next/link";

const navItems = [
  { icon: LayoutCellsLarge, href: "/dashboard/recruiter", label: "Dashboard" },
  { icon: CirclePlus, href: "/dashboard/recruiter/jobs/new", label: "Add Jobs" },
  { icon: Briefcase, href: "/dashboard/recruiter/jobs/", label: "Manage Jobs" },
  { icon: Briefcase, href: "/dashboard/recruiter/company/", label: "Company Profile" },
  { icon: Persons, href: "/dashboard/recruiter/company", label: "Applications" },
  { icon: Gear, href: "/dashboard/recruiter/settings", label: "Settings" },
];

export function DashboardSidebar() {

  const navContent = <nav className="flex flex-col gap-1">
    {navItems.map((item) => (
      <Link
        href={item.href}
        key={item.label}
        type="button"
        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
      >
        <item.icon className="size-5 text-slate-400" />
        {item.label}
      </Link>
    ))}
  </nav>

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-default p-4 lg:block">
        {navContent}
      </aside>
      <Drawer>
        <Button className={'lg:hidden'} variant="outline">
          <LayoutSideContent />
          Menu
        </Button>

        <Drawer.Backdrop>
          <Drawer.Content placement="left">
            <Drawer.Dialog className="border-r border-white/10 bg-slate-950 text-slate-100 sm:max-w-xs">
              <Drawer.CloseTrigger className="text-slate-300 hover:text-white" />

              <Drawer.Header>
                <Drawer.Heading className="text-slate-100">Navigation</Drawer.Heading>
              </Drawer.Header>

              <Drawer.Body>
                {navContent}
              </Drawer.Body>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
    </>
  );
}