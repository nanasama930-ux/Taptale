import { TabBar } from "@/components/ui/TabBar";

export default function TabsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative h-full flex flex-col overflow-hidden bg-[#0d0d0f]">
      {/* Page content */}
      <main className="flex-1 overflow-hidden">{children}</main>

      {/* Bottom Tab Bar */}
      <TabBar />
    </div>
  );
}