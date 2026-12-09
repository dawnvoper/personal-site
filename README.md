# 林小满 · 个人主页

一个纯静态的个人主页：手写 HTML / CSS / JavaScript，没有框架、没有构建步骤、没有外部字体依赖。

## 页面包含

- 首页：自我介绍、手绘风桌面插画、打字机效果、上海本地时间
- 关于：个人简介、快速信息卡、数字统计
- 技能：能力条、工具箱
- 作品：三个练习项目，点击「查看项目」打开详情弹窗
- 联系：邮箱一键复制、社交链接
- 细节：深浅色主题、滚动进度、滚动显现、移动端全屏导航、减少动效适配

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
└── README.md
```

## 自定义

1. 把「林小满」替换成你的名字，修改 `index.html` 中的简介、邮箱和社交链接。
2. 颜色集中在 `assets/css/style.css` 顶部的 `:root` 变量里。
3. 项目详情在 `assets/js/main.js` 的 `projects` 对象里维护。

## 部署

这是纯静态站点，可直接部署到 GitHub Pages、Gitee Pages、Netlify、Vercel 或任意静态托管平台。推送到 GitHub 后，在仓库 **Settings → Pages** 中选择 `main` 分支根目录即可。

> 说明：页面中的姓名、邮箱与社交链接为示例内容，提交作业前请替换成自己的信息。
