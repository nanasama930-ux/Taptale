import { TabBar } from "@/components/ui/TabBar";

export default function TabsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative h-full flex flex-col overflow-hidden">
      {/*
       * TabBar 已改为 fixed 悬浮定位（脱离文档流）
       * main 底部留出 TabBar 占用的视觉高度：62px(bar) + 25px(bottom) + 8px(margin) ≈ 95px
       */}
      <main className="flex-1 overflow-hidden">
        {children}
      </main>

      {/* Floating Tab Bar */}
      <TabBar />
    </div>
  );
}