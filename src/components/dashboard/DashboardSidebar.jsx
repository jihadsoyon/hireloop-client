import { Bell, Envelope, Gear, House, LayoutSideContent, Magnifier, Person } from "@gravity-ui/icons";
import { Button, Drawer } from "@heroui/react";

const navItems = [
  { icon: House, label: "Home" },
  { icon: Magnifier, label: "Search" },
  { icon: Bell, label: "Notifications" },
  { icon: Envelope, label: "Messages" },
  { icon: Person, label: "Profile" },
  { icon: Gear, label: "Settings" },
];

export function DashboardSidebar() {

  const navContent = <nav className="flex flex-col gap-1">
    {navItems.map((item) => (
      <button
        key={item.label}
        type="button"
        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
      >
        <item.icon className="size-5 text-slate-400" />
        {item.label}
      </button>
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