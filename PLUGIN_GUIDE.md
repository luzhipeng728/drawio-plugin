# Draw.io 插件加载完整指南

## ⚠️ 重要发现

经过测试发现：
1. **draw.io 桌面版不支持外部插件**（即使使用 `--enable-plugins` 参数）
2. **Web 版本不允许从 localhost 加载插件**（CORS 安全策略限制）
3. **必须使用 HTTPS 公开 URL 加载插件**

## ✅ 可行的解决方案

### 方案 1：使用 GitHub Gist（推荐）

这是最简单的方式，无需搭建服务器：

#### 步骤 1：创建 GitHub Gist

1. 访问 https://gist.github.com/
2. 登录您的 GitHub 账号
3. 创建一个新的 Gist：
   - 文件名：`hello-plugin.js`
   - 内容：复制 `hello-plugin.js` 的全部内容
   - 类型：Public（公开）
4. 点击 "Create public gist" 创建

#### 步骤 2：获取 Raw URL

创建后，点击 "Raw" 按钮，复制 URL，格式类似：
```
https://gist.githubusercontent.com/YOUR_USERNAME/GIST_ID/raw/HASH/hello-plugin.js
```

#### 步骤 3：使用 CORS 代理加载

由于 GitHub Raw 文件的 MIME 类型问题，需要使用 CORS 代理：

**方法 A：使用 yacdn.org 代理**
```
https://app.diagrams.net/?splash=0&p=https://yacdn.org/serve/YOUR_RAW_GIST_URL
```

**方法 B：使用 jsdelivr CDN（推荐）**
```
https://app.diagrams.net/?splash=0&p=https://cdn.jsdelivr.net/gh/YOUR_USERNAME/YOUR_REPO@main/hello-plugin.js
```

### 方案 2：使用 GitHub Pages

#### 步骤 1：创建 GitHub 仓库并启用 Pages

1. 将当前项目推送到 GitHub
2. 在仓库设置中启用 GitHub Pages
3. 选择分支（如 `main`）和目录（如根目录或 `/docs`）

#### 步骤 2：访问插件

插件 URL 将是：
```
https://YOUR_USERNAME.github.io/YOUR_REPO/hello-plugin.js
```

#### 步骤 3：在 draw.io 中加载

```
https://app.diagrams.net/?splash=0&p=https://YOUR_USERNAME.github.io/YOUR_REPO/hello-plugin.js
```

### 方案 3：使用其他公开 HTTPS 服务器

如果您有自己的服务器或云存储（如 AWS S3、Cloudflare Pages 等），只需：

1. 上传 `hello-plugin.js` 到可公开访问的 HTTPS URL
2. 确保服务器设置了正确的 CORS 头：
   ```
   Access-Control-Allow-Origin: *
   Access-Control-Allow-Methods: GET
   ```
3. 使用 URL 参数加载：
   ```
   https://app.diagrams.net/?splash=0&p=https://your-server.com/hello-plugin.js
   ```

## 🚀 快速测试（推荐）

### 使用 GitHub Gist 最快捷的方法：

1. **创建 Gist**：
   ```bash
   # 复制插件内容
   cat hello-plugin.js
   ```

2. **手动创建**：
   - 访问 https://gist.github.com/
   - 粘贴插件代码
   - 创建公开 Gist

3. **获取可用 URL**：
   点击 Raw 按钮后，使用类似这样的 URL：
   ```
   https://app.diagrams.net/?splash=0&p=https://gist.githubusercontent.com/USERNAME/GIST_ID/raw/hello-plugin.js
   ```

## 📝 插件开发工作流

1. **本地开发**：修改 `hello-plugin.js`
2. **上传到 Gist 或 GitHub**：更新远程文件
3. **测试**：在浏览器中访问 draw.io URL（带插件参数）
4. **调试**：打开浏览器控制台查看日志

## 🔧 调试技巧

- 打开浏览器控制台（Cmd+Option+I 或 F12）
- 查看 Console 标签，应该能看到：
  - 插件加载信息
  - "Hello Plugin 已成功加载！"
- 查看 Network 标签，检查插件文件是否成功加载（状态 200）
- 如果插件未加载，检查：
  - URL 是否可公开访问
  - 是否使用了 HTTPS
  - CORS 头是否正确

## ⚡ 示例命令

### 使用 GitHub CLI 创建 Gist（如果已安装）

```bash
# 安装 GitHub CLI（如果未安装）
brew install gh

# 登录
gh auth login

# 创建公开 Gist
gh gist create hello-plugin.js --public

# 获取 Gist URL
# 输出类似：https://gist.github.com/USERNAME/GIST_ID
```

然后使用：
```
https://app.diagrams.net/?splash=0&p=https://gist.githubusercontent.com/USERNAME/GIST_ID/raw/hello-plugin.js
```

## 📚 参考资源

- draw.io 插件文档：https://github.com/jgraph/drawio/wiki/Plugins
- draw.io 插件示例：https://github.com/jgraph/drawio-plugins
- mxGraph API：https://jgraph.github.io/mxgraph/docs/js-api/files/index-txt.html
