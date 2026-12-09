# 林小满 · 个人主页

一个纯静态的个人主页：手写 HTML / CSS / JavaScript，没有框架、没有构建步骤、没有外部字体依赖。

## 页面包含

- 首页：自我介绍、手绘风桌面插画、打字机效果、上海本地时间
- 关于：个人简介、快速信息卡、数字统计
- 技能：能力条、工具箱
- 作品：三个练习项目，点击「查看项目」打开详情弹窗
- 游戏：原生 JavaScript 写的「记忆翻牌」，8 对汉字、计时、步数与本地最佳记录
- 联系：邮箱一键复制、社交链接
- 细节：深浅色主题、滚动进度、滚动显现、移动端全屏导航、减少动效适配

## 在线预览

- 临时公网预览（BrewPage，免注册托管，有效期至 2027-01-08）：<https://gm602lzhjz.brewpage.app/>
- 正式 GitHub Pages 地址：绑定 GitHub 账号并推送后补充。

## 本地预览

直接双击 `index.html` 即可；或者起一个本地静态服务器：

```bash
python -m http.server 8080
# 打开 http://localhost:8080
```

## 目录

```text
personal-site/
├── index.html
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── favicon.svg
├── screenshots/
│   ├── desktop-full.png
│   └── mobile-full.png
├── .github/workflows/pages.yml
└── README.md
```

## 自定义

1. 把「林小满」替换成你的名字，修改 `index.html` 中的简介、邮箱和社交链接。
2. 颜色集中在 `assets/css/style.css` 顶部的 `:root` 变量里。
3. 项目详情在 `assets/js/main.js` 的 `projects` 对象里维护。
4. 小游戏的 8 个汉字在 `assets/js/main.js` 的 `characters` 数组里。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个公开仓库（例如 `personal-site`）。
2. 推送代码：

   ```bash
   git remote add origin https://github.com/<你的用户名>/personal-site.git
   git push -u origin main
   ```

3. 打开仓库 **Settings → Pages**，在 **Build and deployment → Source** 中选择 **GitHub Actions**。
4. 推送后 `.github/workflows/pages.yml` 会自动发布，网址通常是：

   ```text
   https://<你的用户名>.github.io/personal-site/
   ```

也可以在 **Settings → Pages** 中选择 `main` 分支根目录（`/`）部署，无需 Action。

## 版本记录

```text
1. 搭建个人主页的基础结构与视觉系统
2. 新增记忆翻牌小游戏与移动端导航
3. 补充部署配置、页面截图与说明文档
4. 记录公网预览地址
```

> 说明：页面中的姓名、邮箱与社交链接为示例内容，提交作业前请替换成自己的信息。
