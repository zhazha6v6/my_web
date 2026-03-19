# 个人网站

这是一个个人网站，用于展示个人资料和作品集。

## 功能特点

- 响应式设计，适配各种设备
- 平滑滚动效果
- 作品集网格布局
- 联系表单
- 现代简约风格

## 目录结构

```
.
├── index.html          # 主页面
├── styles.css          # 样式文件
├── script.js           # 脚本文件
└── README.md           # 说明文档
```

## 如何部署到 GitHub Pages

### 步骤 1: 安装 Git

如果您还没有安装 Git，请从 [Git 官网](https://git-scm.com/downloads) 下载并安装。

### 步骤 2: 创建 GitHub 仓库

1. 登录 GitHub
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 输入仓库名称（例如 "personal-website"）
4. 选择 "Public" 或 "Private"
5. 点击 "Create repository"

### 步骤 3: 初始化本地仓库并推送

在网站目录下执行以下命令：

```bash
# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交更改
git commit -m "Initial commit"

# 关联远程仓库（将 <username> 和 <repository> 替换为您的 GitHub 用户名和仓库名）
git remote add origin https://github.com/<username>/<repository>.git

# 推送到 GitHub
git push -u origin main
```

### 步骤 4: 启用 GitHub Pages

1. 进入 GitHub 仓库页面
2. 点击 "Settings"
3. 找到 "Pages" 部分
4. 在 "Source" 下拉菜单中选择 "main" 分支
5. 点击 "Save"
6. 等待几分钟，GitHub Pages 将会部署您的网站

### 步骤 5: 访问您的网站

部署完成后，您可以通过以下 URL 访问您的网站：

```
https://<username>.github.io/<repository>/
```

## 如何自定义

1. **修改个人信息**：编辑 `index.html` 文件中的个人介绍和联系信息
2. **添加作品集**：在 `index.html` 文件的 `portfolio-grid` 部分添加新的项目
3. **自定义样式**：修改 `styles.css` 文件中的颜色、字体和布局
4. **添加交互功能**：修改 `script.js` 文件添加更多功能

## 技术栈

- HTML5
- CSS3
- JavaScript
- 响应式设计