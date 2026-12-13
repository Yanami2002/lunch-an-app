import { ChevronDown } from "lucide-react";

const steps = [
  ["修改首页", "src/app/page.tsx", "找到标题“从这里出发”，换成你的项目名称。保存文件后，开发页面会自动刷新。"],
  ["添加组件", "src/components/", "在此目录创建 Header.tsx，导出 Header 组件。在首页通过 @/components/Header 导入并使用它。"],
  ["更新站点信息", "src/libs/site.ts", "编辑 name 和 description，浏览器标签页标题和页面描述会同步更新。"],
];

export function Guide() {
  return (
    <section id="guide" className="mt-16 pb-20">
      <h2 className="mb-5 text-2xl font-semibold">快速上手</h2>
      {steps.map(([title, path, detail], index) => (
        <details key={path} className="group border-t border-black/15 last:border-b">
          <summary className="flex cursor-pointer list-none items-center gap-4 py-5 hover:text-teal-700 [&::-webkit-details-marker]:hidden">
            <span className="font-mono text-sm text-teal-700">0{index + 1}</span>
            <span className="flex flex-1 flex-wrap items-center justify-between gap-x-5 gap-y-1">
              <strong className="font-medium">{title}</strong>
              <code className="text-sm text-slate-600">{path}</code>
            </span>
            <ChevronDown size={18} className="group-open:rotate-180" />
          </summary>
          <p className="pb-6 pl-8 leading-7 text-slate-600">{detail}</p>
        </details>
      ))}
    </section>
  );
}
