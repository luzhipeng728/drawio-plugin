# Draw.io 插件开发

## 测试插件说明

已创建一个简单的 `hello-plugin.js` 测试插件，功能包括：
- 在工具栏添加一个按钮
- 在 Help 菜单添加菜单项
- 点击后显示欢迎对话框

## ⚠️ 重要提示

**Web 版本（app.diagrams.net）由于安全策略限制，无法从 localhost 加载插件。**
**推荐使用桌面应用进行插件开发和测试。**

## 🚀 快速开始（推荐方法）

### 使用一键启动脚本

```bash
./load-plugin.sh
```

这将自动启动 draw.io 并启用插件支持。

### 手动启动方式

1. **启动 draw.io 并启用插件**
   ```bash
   /Applications/draw.io.app/Contents/MacOS/draw.io --enable-plugins
   ```

2. **加载插件**
   - 在 draw.io 中，点击 `Extras`（额外） > `Plugins...`（插件）
   - 点击 `Add`（添加）按钮
   - 选择 `hello-plugin.js` 文件
   - 插件将被加载并立即生效

3. **测试插件**
   - 查看工具栏右侧是否有新按钮
   - 点击 `Help`（帮助） > `Hello Plugin`
   - 应该会弹出欢迎对话框

## 📝 开发提示

- **修改插件**：修改 `.js` 文件后，需要在 draw.io 中重新加载插件：
  - `Extras` > `Plugins...` > 点击插件旁的刷新按钮
  - 或者重启 draw.io
- **调试**：使用 `console.log()` 输出调试信息
  - Mac: `Cmd + Option + I` 打开开发者工具
- **插件持久化**：插件需要每次启动时手动加载，除非配置到插件列表中

## 其他加载方式

### 使用在线托管（用于部署）

1. 将插件文件上传到可公开访问的 HTTPS 服务器（如 GitHub Pages）
2. 使用 URL 参数加载：
   ```
   https://app.diagrams.net/?p=https://your-server.com/hello-plugin.js
   ```

**注意**：必须使用 HTTPS，不能使用 HTTP 或 localhost

## 下一步

- 根据需求修改 `hello-plugin.js`
- 添加更多功能（自定义形状、工具、命令等）
- 参考官方插件示例：https://github.com/jgraph/drawio-plugins
