# 一平方公里的王国

默认开放麦穗岛的 Three.js 微缩海岛导航首页。村民就是网站书签。模型、动画、图标、材质和交互音都随应用提供，打开场景不需要远程资源。

[在线试用](https://wzuu.github.io/miniature-model-navigation/) · [下载离线网页](https://github.com/wzuu/miniature-model-navigation/releases/latest/download/islet.html) · [下载新标签页扩展](https://github.com/wzuu/miniature-model-navigation/releases/latest/download/islet-newtab.zip)

![麦穗岛首页，点击村民访问常用网站](screenshots/home.jpg)

## 首页设置

点击右下角齿轮，填写浏览器标签页标题，选择链接在当前标签页或新标签页打开。搜索支持百度、Google、Bing、DuckDuckGo、搜狗和 360 搜索。直接输入网址时会前往该网址。

可单独开关时间、日期、天气与时段、音效按钮、隐藏界面按钮、头顶昵称、搜索按钮、切换小岛、管理村民、新增村民、网站悬停提示、抵达提示和小船提示。点击「保存设置」后生效。隐藏按钮不会禁用键盘快捷键，右下角的齿轮始终可用于恢复设置。「恢复默认设置」后保存不会删除书签。

![首页设置面板](screenshots/settings.jpg)

## 群岛实景

| 2 · 樱见岛 | 3 · 椰风湾 |
| --- | --- |
| ![樱花与五重塔](screenshots/island-2.jpg) | ![椰林与灯塔](screenshots/island-3.jpg) |
| **4 · 雪松岭** | **5 · 流金沙洲** |
| ![雪峰与缆车](screenshots/island-4.jpg) | ![绿洲与集市](screenshots/island-5.jpg) |

![6 · 星月屿的观测台与水晶花园](screenshots/island-6.jpg)

## 直接使用

- 双击打开下载的 `islet.html`。也可以将浏览器打开后的本地文件地址设为启动页。单文件版无需安装 Node.js。
- 将海岛作为 Chrome 或 Edge 的新标签页时，打开 `chrome://extensions/` 或 `edge://extensions/`，开启开发者模式，点「加载已解压的扩展程序」，选择本项目的 `dist` 目录。若使用 ZIP，请先解压，再选择含有 `manifest.json` 的目录。加载后请保留该目录。
- 在普通网站上使用时，将整个 `dist` 目录静态托管，打开对应的首页地址。请使用支持 WebGL 2 的浏览器并开启硬件加速。

## 群岛导航

在「首页设置 → 我的小岛」勾选其他小岛并保存。数字键 1 至 6 固定对应麦穗岛、樱见岛、椰风湾、雪松岭、流金沙洲和星月屿。启用多座岛后，底部地图按钮可展开选岛菜单，数字角标代表当前岛。点击码头旁的小船前往下一岛，自动跳过未启用的小岛并循环。

鼠标或手指左右拖动可以预览相邻海岛，短距离松开会回弹。向左滑动前往下一岛，向右滑动返回上一岛。按住 Shift 拖动可绕岛旋转。纯景观模式仍支持数字键、拖动和小船。搜索和填写表单时不会触发数字切岛。

![五岛职业模型预览](screenshots/island-jobs.png)

新增村民时，职业列表优先显示本岛的 5 种职业，也可选麦穗岛的原有职业。随机外观从本岛职业中抽取。恢复默认书签会用本岛职业重新生成 10 位村民。职业与推荐配色见 `src/jobs.ts`，五岛服饰和道具见 `src/world/costumes.ts`。

各岛独立管理村民与书签，共享天气设置。原有书签保留在麦穗岛，新增小岛初始为空。隐藏小岛后重新启用可找回村民。活动区会按岛屿重新命名，村民仍沿对应区域活动。浏览器会记住上次选择的岛。岛屿信息见 `src/islands.ts`，场景模型见 `src/world/destinations.ts`，过渡和相机见 `src/world/scene.ts`。

## 操作

| 操作 | 效果 |
| --- | --- |
| 悬停、单击村民 | 村民停步，显示网站名和图标。单击按设置的打开方式前往该网站 |
| 按住村民拖动，松手甩出 | 村民会摆动手脚、碰边回弹，再落回原来的路线 |
| 右键村民或在触屏上长按不动后松手 | 编辑或删除书签 |
| 首页设置 → 画质 | 默认高清。选择均衡或流畅，保存后立即生效并记住选择 |
| 底部的加号 | 新增村民，可选职业、帽子和服装颜色、常驻区域 |
| 底部的双人按钮 | 打开村民名册，可直接访问、编辑、删除或恢复默认书签 |
| 按 `/` 或点搜索 | 输入网址直接前往，输入关键词使用选定的搜索引擎，默认百度。失焦或按 `Esc` 收起 |
| 按 `H` 或点右上角眼睛 | 隐藏界面。按 `H`、`Esc` 或轻点场景恢复 |
| 上下拖动、按住 Shift 拖动、滚轮或双指缩放 | 调整视角。没有弹窗时按 `Esc` 回到初始视角 |
| 右上角时段和音量 | 切换天气与时段。交互音默认关闭 |

浏览器新标签页有时会先聚焦地址栏。点一下海面使页面获得焦点即可使用快捷键。

首页设置、村民和时段保存在当前浏览器当前来源的 localStorage。网页、扩展和本地文件各自独立，换浏览器、换地址或移动本地文件时可能无法沿用原记录。清除站点数据会清除自定义记录。应用不会读取或修改浏览器原有的书签。预设站点使用本地图标，其他网站使用名称的首字符徽标。

## 开发与构建

使用 Node.js 22.12 以上版本。在项目目录运行以下命令。

```sh
npm ci
npm run dev
npm run build
npm run preview
```

开发和预览是两个独立的本地服务，地址以各自终端显示为准。`npm run build` 先执行 TypeScript 检查，再从同一份 `dist` 生成离线网页 `output/一平方公里的王国.html` 和扩展包 `output/islet-newtab.zip`。

推送代码到 `main` 后，[发布工作流](.github/workflows/publish.yml) 自动部署 GitHub Pages，并将离线网页和扩展包上传到 [Releases](https://github.com/wzuu/miniature-model-navigation/releases)。构建产物无需提交。只改 README、截图或 output 目录时跳过发布。

| 路径 | 负责内容 |
| --- | --- |
| `src/main.ts`、`src/chrome.ts`、`src/style.css` | 手势、快捷键、访问网站、界面与管理表单 |
| `src/bookmarks.ts` | 默认村民、链接校验、配置存储 |
| `src/world/scene.ts`、`src/world/lens.ts` | 正交相机、日照、阴影、景深和环境光遮蔽 |
| `src/world/terrain.ts`、`garden.ts`、`sea.ts` | 海岸地形、道路、植被、麦田和海面着色器 |
| `src/world/buildings.ts`、`harbour.ts`、`weather.ts` | 建筑、风车、积雪、码头、渔船、鸟群、炊烟 |
| `src/world/person.ts`、`residents.ts`、`src/portrait.ts` | 村民模型、动作、路线、命中检测和换装预览 |
| `public/manifest.json` | 新标签页扩展入口 |
| `scripts/offline.mjs` | 单文件打包和第三方许可 |

第三方依赖的许可和标识说明见 `dist/THIRD_PARTY.txt`。


## 天气、时段和昵称

右上角可以分别手动选择天气和时段，或独立开启两个跟随开关。手动选择会关闭对应的自动模式。时段以设备时间为准，05:00 起是清晨，08:00 起是白天，17:00 起是黄昏，19:00 起是月夜。

开启城市天气后，输入城市名或拼音并选择匹配项。城市查询和天气由 [Open-Meteo](https://open-meteo.com/) 提供，仅发送搜索词或所选城市的经纬度，不读取设备位置。天气缓存 30 分钟，页面可见时自动更新，失败后保留已有天气并在 5 分钟后重试。关闭同步即可离线使用手动天气。

编辑村民时可设置最多 16 个字符的昵称，留空沿用网站名称。管理村民面板可统一开关头顶昵称。按 H 进入纯景观模式时昵称一起隐藏。
