# 我的待办

一个用于验证 Grape 和 CodeArts 流水线的纯前端 Demo。支持新增、完成、删除、按状态筛选和查看完成进度。待办保存在当前浏览器的 `localStorage`。

## 本地运行

在本目录使用 Node.js 22 或更高版本运行。

```bash
npm ci
npm run dev
```

打开 `http://127.0.0.1:4173`。运行 `npm test` 执行测试，运行 `npm run build` 生成 `dist/`，再用 `npm run preview` 预览产物。

## 跑一次流水线

1. 将本目录的内容放到独立 GitHub 仓库的根目录，包含隐藏的 `.github/`。推送 `main` 后，在 **Actions → Frontend CI** 确认基线为绿。工作流会安装、测试、构建并上传 `frontend-dist`。
2. 将仓库接入 Grape。在运行时确认 `codearts` 引擎可用，再从 Grape 仓库工作区手动派发下方需求，编码阶段选用 `codearts`。如果要验证 GitHub Issue 自动派发，还需单独配置 GitHub 能访问的 Grape Webhook。
3. 验收时核对 Grape 的任务记录和 `codearts` 执行日志，再打开生成的 PR。确认 **Test and build** 通过，并能在对应的工作流运行中下载 `frontend-dist`。需要单独重跑时，可在 Actions 使用 **Run workflow**。

如果还要验证 CodeArts Build，在构建任务中选择 Node.js 22 或更高版本并依次执行下面的命令，归档目录设为 `dist/`。

```bash
npm ci
npm test
npm run build
```

## 派发给 Grape 的需求

**标题**　添加「清除已完成」按钮

> 在筛选栏旁添加「清除已完成」按钮。点击后只移除已完成的事项，保留进行中事项的顺序。没有已完成事项时，按钮禁用。更新完成进度，并确保刷新后保留清除结果。给清除逻辑补充单元测试，运行 `npm test` 和 `npm run build`，提交 PR 并说明如何验收。
