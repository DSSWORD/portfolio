# DSSWORD 的作品集

这是 DSSWORD 的个人作品集，使用 Astro 和 Tailwind CSS 构建。首页展示精选作品，并链接到作品集、博客和游戏库，调研页从导航栏进入。导航栏可切换简体中文和 English。中文沿用原网址，英文在网站的 `/en/` 路径下。

## 修改内容

- `src/data/personal.json` 保存个人介绍、社交链接和技能。技能按 `{ "group": "策划", "items": [...] }` 分组展示。英文首页文案在 `src/data/personal.en.json`。
- `src/data/projects.json` 保存自己制作的作品。`type` 填 `web` 会展示在「网页」，填 `game` 会展示在「游戏」。填写 `slug` 和 `details` 后，作品卡片会链接到独立详情页。首页的项目经历使用同一份作品数据，可用 `experienceSummary` 自定义简述。`featured` 填 `true` 的作品会出现在首页的「精选作品」，有 `competitionResult.award` 时会显示获奖标签。在 `details.collaborators` 里给自己加上 `"me": true`，制作成员列表会标出「我」。可翻译的文字字段支持普通字符串或 `{ "zh-CN": "中文", "en": "English" }`。
- `src/data/steam-games.json` 保存 Steam 游戏和已核实的累计游玩时长，封面存放在 `public/images/steam/`。时长以 `updatedAt` 的采集日期为准，页面按时长从高到低展示。
- `src/data/games.json` 保存手动填写的游戏记录。收录第一款时，把 `[]` 改为 `[{ "title": "游戏名" }]`，也可填写 `platform`（平台）、`status`（游玩状态）和 `note`（感想）。
- `src/content/blog/` 存放博客文章。使用 Markdown 编写，文件名作为网址的一部分。`project` 填写作品的 `slug` 后，文章会出现在对应的作品详情页。英文译文放在 `src/content/blog/en/`，文件名与中文文章相同。
- `public/images/` 存放头像和作品截图。

## 本地预览

安装 Node.js 24 后，在仓库目录运行 `npm ci` 和 `npm run dev`，打开终端显示的本地网址。运行 `npm run build` 可以检查发布版本。

## 发布

将更改推送到 GitHub，在仓库的 **Settings → Pages → Source** 选择 **GitHub Actions**，然后在 **Actions → 2. Deploy to GitHub Pages** 点击 **Run workflow**。

项目参考 [Astro Portfolio Theme](https://github.com/MarcusHoltz/astro-portfolio-theme)。[DSSWORD 的 GitHub 主页](https://github.com/DSSWORD)和 [Tend 项目说明](https://github.com/DSSWORD/kuyo-todo-list)提供了首页的公开资料。
