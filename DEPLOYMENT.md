# cc-connect 部署和使用指南

## 概述

本项目支持以下三种使用方式：

1. **npm 全局安装** (推荐用于日常使用)
2. **本地源码编译** (推荐用于开发和调试)
3. **GitHub 安装** (推荐用于分发 fork 版本)

---

## 方式一：npm 全局安装 (推荐)

### 从官方安装
```bash
npm install -g cc-connect
```

### 从主人的 Fork 安装
```bash
npm install -g github:lyleArcher/cc-connect --ignore-scripts
```

然后复制本地编译的二进制：
```bash
# 在项目目录执行
cp bin/cc-connect.exe $(npm config get prefix)/node_modules/cc-connect/bin/cc-connect.exe
```

---

## 方式二：本地源码编译

### 前置条件
- 安装 Go 1.22+ (推荐最新稳定版)

### 编译步骤
```bash
cd W:\gitRep\cc-connect

# 编译
go build -o bin/cc-connect.exe ./cmd/cc-connect

# 或者使用 Makefile
make build
```

### 运行
```bash
# 直接运行编译后的二进制
./bin/cc-connect.exe

# 或者使用 go run
go run ./cmd/cc-connect
```

---

## 方式三：开发模式 (npm link)

### 设置开发环境
```bash
# 1. 进入 npm 目录
cd W:\gitRep\cc-connect\npm

# 2. 创建 npm 链接
npm link --ignore-scripts

# 3. 复制本地编译的二进制
cp ../bin/cc-connect.exe $(npm config get prefix)/node_modules/cc-connect/bin/cc-connect.exe
```

### 修改 run.js (已应用)

项目的 `run.js` 已经修改为：
- 跳过版本号检查
- 安装失败时不退出
- 优先使用现有的二进制文件

这样可以方便地使用本地编译的二进制，而不需要从 GitHub Releases 下载。

---

## 目录结构

```
cc-connect/
├── cmd/cc-connect/          # 主程序入口
├── npm/                     # npm 包相关文件
│   ├── package.json         # npm 包配置
│   ├── run.js               # npm 包装器 (已修改)
│   ├── install.js           # 安装脚本
│   └── README.md
├── bin/                     # 编译后的二进制
│   └── cc-connect.exe
├── config.example.toml      # 配置示例
└── ...
```

---

## 配置说明

配置文件位置 (按优先级)：
1. `-config <path>` 指定的路径
2. `./config.toml` (当前目录)
3. `~/.cc-connect/config.toml` (全局配置，推荐)

### 创建全局配置
```bash
mkdir -p ~/.cc-connect
cp config.example.toml ~/.cc-connect/config.toml
```

然后编辑 `~/.cc-connect/config.toml` 配置你的项目和使用平台。

---

## 常用命令

```bash
# 查看版本
cc-connect --version

# 运行
cc-connect

# 指定配置文件
cc-connect -config /path/to/config.toml

# 查看帮助
cc-connect --help
```

---

## 升级步骤

### 从主人 Fork 升级
```bash
# 1. 拉取最新代码
cd W:\gitRep\cc-connect
git pull origin main

# 2. 重新编译
go build -o bin/cc-connect.exe ./cmd/cc-connect

# 3. 更新全局 npm 包
npm link --ignore-scripts

# 4. 复制新编译的二进制
cp bin/cc-connect.exe $(npm config get prefix)/node_modules/cc-connect/bin/cc-connect.exe
```

---

## 开发说明

### 修改 npm 包配置
编辑 `npm/package.json`：
- `version`: 版本号
- `repository.url`: GitHub 仓库地址
- `author`: 作者信息

### 修改安装行为
编辑 `npm/run.js`：
- `needsReinstall()`: 控制何时重新安装二进制
- 安装失败时的处理逻辑

### 编译二进制
```bash
# Windows
go build -o bin/cc-connect.exe ./cmd/cc-connect

# Linux/macOS
go build -o bin/cc-connect ./cmd/cc-connect
```

---

## 分享给同事

同事可以通过以下方式安装主人的版本：

```bash
# 从 GitHub 安装
npm install -g github:lyleArcher/cc-connect --ignore-scripts

# 然后手动复制二进制 (可选)
# 或者等待主人发布到 npm
```

---

## 问题排查

### 1. `cc-connect: command not found`
检查 PATH 是否包含 npm 全局目录：
```bash
npm config get prefix
# 确保 $(npm config get prefix)/bin 在 PATH 中
```

### 2. 二进制下载失败
使用 `--ignore-scripts` 跳过自动下载，然后手动复制本地编译的二进制。

### 3. 版本检查失败
`run.js` 已修改为跳过版本检查，如果还有问题请检查 `needsReinstall()` 函数。

---

## 备注

- Go 环境安装：`winget install GoLang.Go`
- npm 全局目录：`C:\Users\Lyle Archer\AppData\Roaming\npm`
- 本地编译输出：`bin/cc-connect.exe`
