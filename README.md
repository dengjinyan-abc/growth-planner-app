# Growth Planner App

一个面向手机使用的个人成长计划软件，用于记录每日任务、习惯打卡、运动、学习和自我满意度。项目采用纯前端实现，可以直接部署到 GitHub Pages、腾讯云 COS、阿里云 OSS 等静态网站托管平台。

## 功能

- 首页每日进度：统计当天任务完成情况和习惯打卡情况
- 每日习惯：添加习惯，并按周进行打卡记录
- 任务管理：按日期添加、完成和查看任务
- 运动记录：按日期记录运动项目、数量/时长和备注
- 学习记录：记录每日学习内容
- 英语短文：内置精选英文短文，支持展开阅读和查看翻译
- 励志语录：内置语录库，支持切换
- 我的统计：查看本月完成、连续打卡、运动和学习数据
- 本地保存：数据保存在浏览器本地，无需登录

## 技术栈

- HTML
- CSS
- JavaScript
- LocalStorage

## 项目结构

```text
growth_planner_app/
├── index.html
├── app.js
├── styles.css
└── README.md
```

## 本地运行

可以直接用浏览器打开 `index.html`。

也可以启动一个本地静态服务器：

```bash
python -m http.server 8090
```

然后访问：

```text
http://127.0.0.1:8090/
```

## 部署

本项目是纯静态网页，可以部署到任意静态网站托管服务。

### GitHub Pages

1. 创建 GitHub 仓库
2. 上传 `index.html`、`app.js`、`styles.css`
3. 进入仓库 `Settings -> Pages`
4. Source 选择 `Deploy from a branch`
5. Branch 选择 `main / root`

### 腾讯云 COS

1. 创建 COS 存储桶
2. 设置访问权限为公有读私有写
3. 上传 `index.html`、`app.js`、`styles.css`
4. 开启静态网站功能
5. 索引文档设置为 `index.html`

## 数据说明

当前版本使用浏览器 `localStorage` 保存数据。

这意味着：

- 同一个浏览器中数据会自动保留
- 换设备、换浏览器或清理缓存后，数据可能丢失
- 当前版本暂不支持云端同步

建议后续增加数据导出和导入功能，避免长期使用时数据丢失。

## 后续计划

- 数据导出和导入
- 更完整的英语短文库
- 更多励志语录
- 月度习惯热力图
- 云端同步
- PWA 支持，方便添加到手机桌面

## License

Personal project.
