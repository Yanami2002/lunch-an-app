# Launch

基于 Next.js App Router、React、TypeScript 和 Tailwind CSS 4 的中文起始项目。

## 1. 准备环境

安装 [nvm](https://github.com/nvm-sh/nvm#installing-and-updating) 后，在项目根目录执行以下命令。nvm 会读取 .nvmrc 并安装 Node.js 24。以后切换回项目时执行 `nvm use` 即可。

```sh
nvm install
nvm use
node -v
```


## 2. 启动项目

原工作目录已安装依赖。首次解压源码或重新克隆项目时先执行 `npm ci`。

```sh
npm run dev
```

打开 http://localhost:3000 。如果该端口已占用，请使用终端显示的地址。按 Ctrl+C 停止。

## 3. 修改首页

- 在 `src/app/page.tsx` 修改首页标题，保存后查看浏览器中的变化。
- 在 `src/app/layout.tsx` 设置全站布局，在 `src/libs/site.ts` 修改站点信息。
- 在 `src/components/` 存放可复用组件，参考 `guide.tsx`。通过 `@/` 可以直接引用 `src/` 下的文件。
- 在 `src/app/globals.css` 修改全局样式。Tailwind 通过 `postcss.config.mjs` 加载，可以直接在组件的 className 中使用工具类。
- 将静态资源放入 `public/`，例如 `public/peaks.svg` 在网页中的路径为 `/peaks.svg`。

## 4. 新增路由

创建 `src/app/about/page.tsx`，写入以下内容并访问 http://localhost:3000/about 。

```tsx
export default function About() {
  return <main className="mx-auto max-w-3xl p-8 text-3xl">关于我们</main>;
}
```

## 5. 检查并预览生产版本

先停止开发服务器，再依次执行以下命令。

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

当前 Next.js 配套的部分 ESLint 插件声明支持至 ESLint 9，因此项目使用该版本。npm 安装时可能提示该版本已停止维护。
