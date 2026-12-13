import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Guide } from "@/components/guide";
import { site } from "@/libs/site";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6 sm:px-10">
      <header className="flex items-center justify-between border-b border-black/15 py-6">
        <div className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <Image src="/icon.svg" width={36} height={36} alt="" />
          {site.name}
        </div>
        <a href={site.docs} className="flex items-center gap-1 text-sm hover:underline">
          Next.js 文档 <ArrowUpRight size={16} />
        </a>
      </header>
      <section className="mt-12 grid items-center gap-10 md:grid-cols-2 md:mt-16">
        <div>
          <p className="mb-5 font-mono text-xs tracking-[.2em] text-teal-800">NEXT.JS / APP ROUTER</p>
          <h1 className="text-5xl font-bold tracking-tight lg:text-7xl">
            从这里出发<span className="text-[#ed643a]">.</span>
          </h1>
          <p className="mt-6 max-w-sm text-lg leading-8 text-slate-600">{site.description}</p>
          <a href="#guide" className="mt-8 inline-flex items-center gap-4 rounded-full bg-[#193832] px-6 py-3 text-white hover:bg-teal-800">
            开始使用 <ArrowDown size={18} />
          </a>
        </div>
        <Image src="/peaks.svg" width={640} height={440} alt="" className="w-full rounded-3xl" />
      </section>
      <Guide />
    </main>
  );
}
