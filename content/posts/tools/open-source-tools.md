+++
title = "开源工具列表"
date = "2026-12-25"
lastmod = "2026-12-25"
subtitle = "可持续增补的开源工具清单，含类型、语言、star 与是否纯前端"
description = "整理开源工具项目，表格包含 GitHub 地址、工具类型、开发语言、star 数、是否纯前端与简介，便于检索和后续补充其他来源。"
author = "小智晖"
authors = ["小智晖"]
categories = ["tools"]
tags = ["工具", "开源项目", "GitHub"]
keywords = ["开源工具", "工具列表", "GitHub", "开发工具"]
toc = true
draft = false
+++

这是一份可继续增补的开源工具清单。当前首批数据来自科技爱好者周刊第 1–425 期中的「工具」「软件」以及后期拆出的「AI 相关」栏目，只收录能定位到 GitHub 仓库的项目。同一仓库只保留一行。

## 收录说明

- 采集日期：2026-12-25。star 数与开发语言均为当日 GitHub 快照。
- 开源判定：条目主链接或正文给出 GitHub 仓库地址。
- 未收录：没有 GitHub 仓库的网站、闭源产品、教程、资讯和资源列表。
- 工具类型、是否纯前端根据周刊简介、仓库语言和主题词归类；信息不足时标「待确认」。
- 仓库删除、迁移或归档时仍保留该行，并在简介中注明。

## 统计

- 收录仓库：2818
- 当前可访问：2751
- 暂不可访问或元数据失败：67
- 纯前端：是 458 / 否 1238 / 待确认 1122

按工具类型：

- 命令行：535
- 桌面应用：259
- Web 应用：351
- 浏览器扩展：104
- 开发库/框架：420
- 自托管服务：177
- 移动端：104
- 其他：868

出现较多的开发语言：TypeScript 788、JavaScript 464、Python 358、Go 269、Rust 192、Swift 86、Vue 64、Java 58。

## 命令行

| 名称 | GitHub | 工具类型 | 开发语言 | star 数 | 是否纯前端 | 简介 | 来源期号 |
| --- | --- | --- | --- | ---: | --- | --- | --- |
| OpenCode | [anomalyco/opencode](https://github.com/anomalyco/opencode) | 命令行 | Rust | 236231 | 否 | 一个 AI 终端客户端，可以在命令行向大模型发出指令，操作文件等，类似于 Claude Code，但是开源且不限定大模型种类。（已迁移至 anomalyco/opencode） | 356 |
| MarkItDown | [microsoft/markitdown](https://github.com/microsoft/markitdown) | 命令行 | Python | 204368 | 否 | 微软官方推出的工具，将各种格式的文件（主要是 Office 文件）转成 Markdown 格式。标题是 GitHub 仓库链接，下面是线上体验。 | 331 |
| Gemini CLI | [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli) | 命令行 | TypeScript | 110261 | 否 | 谷歌推出的基于终端的 AI 客户端，可以完成各种 AI 操作，包括调用谷歌的视频模型 Veo 和图像模型 Imagen。 此前，其他 AI 公司已经发布了类似的命令行产品，比... | 354 |
| Windows Terminal | [microsoft/terminal](https://github.com/microsoft/terminal) | 命令行 | C++ | 105771 | 否 | 微软新发布的 Windows 终端，提供多标签、分割窗口、快捷键、完整的 Unicode 字符支持等功能。 | 55 |
| uv | [astral-sh/uv](https://github.com/astral-sh/uv) | 命令行 | Rust | 93807 | 否 | Rust 语言写的 Python 包安装器，可以替代 pip，运行速度更快，参见介绍文章。 | 324 |
| syncthing | [syncthing/syncthing](https://github.com/syncthing/syncthing) | 命令行 | Go | 92122 | 否 | 多台电脑之间自动同步文件夹的工具，可以在命令行作为服务运行，也提供图形界面。 | 50 |
| lazygit | [jesseduffield/lazygit](https://github.com/jesseduffield/lazygit) | 命令行 | Go | 84688 | 否 | Git 操作，你喜欢使用命令行还是图形界面？这个项目可以在命令行提供 Git 的图形界面。 | 19 |
| Mole | [tw93/Mole](https://github.com/tw93/Mole) | 命令行 | Shell | 79051 | 否 | 开源的 Mac 电脑清理和优化工具。 | 388 |
| Act | [nektos/act](https://github.com/nektos/act) | 命令行 | Go | 73006 | 否 | 一个在本机搭建 GitHub Actions 环境的工具，让你在本机运行 GitHub Actions，可以用来验证 workflow 文件是否正确。 | 175 |
| bat | [sharkdp/bat](https://github.com/sharkdp/bat) | 命令行 | Rust | 61879 | 否 | 命令行的 cat 命令用来显示文件的内容，bat 命令完全跟 cat 一致，只有一个地方不一样，就是现在的内容会带有行号和代码高亮。 | 4 |
| mkcert | [FiloSottile/mkcert](https://github.com/FiloSottile/mkcert) | 命令行 | Go | 60076 | 否 | 生成本地 HTTPS 加密证书的工具，一个命令就可以生成证书，不需要任何配置。图片是就是它默认为 localhost 生成的加密证书。 | 12 |
| Rich | [Textualize/rich](https://github.com/Textualize/rich) | 命令行 | Python | 58178 | 否 | 一个 Python 的终端样式库，可以用在脚本里面，在命令行显示颜色和样式。 另外，还有一个已经封装好的独立命令 Rich Cli，可以通过参数指定样式，比如下图是居中显示边... | 197 |
| You-Get | [soimort/you-get](https://github.com/soimort/you-get) | 命令行 | Python | 56832 | 否 | 一个从影音网站下载视频的命令行工具，比 yt-dlp 简单一点。 | 337 |
| dive | [wagoodman/dive](https://github.com/wagoodman/dive) | 命令行 | Go | 54836 | 否 | 我们知道，Docker 的 image 文件不是一个单一文件，而是包含了许多层。该工具用来查看并定制 image 文件的每一层。 | 33、326、398 |
| lazydocker | [jesseduffield/lazydocker](https://github.com/jesseduffield/lazydocker) | 命令行 | Go | 53663 | 否 | 命令行管理 Docker 服务的一个图形界面工具。 | 67、189 |
| Ruff | [astral-sh/ruff](https://github.com/astral-sh/ruff) | 命令行 | Rust | 52149 | 否 | Rust 语言写的 Python Linter，用来检查 Python 代码是否风格正确，运行速度非常快。 | 266 |
| zx | [google/zx](https://github.com/google/zx) | 命令行 | JavaScript | 45903 | 否 | 一个 JS 库，用来在 JS 脚本里面方便地调用 Bash 命令，很适合使用 JS 语法来写 Bash 脚本。（已归档） | 174 |
| black | [psf/black](https://github.com/psf/black) | 命令行 | Python | 42351 | 否 | Python 语言的格式要求特别高，因为它通过缩进判断语法区块。现在有了这个工具，就可以自动化格式化 Python 代码，所以你不用担心写出风格一团糟的代码。（已迁移至 psf/black） | 9 |
| cheat.sh | [chubin/cheat.sh](https://github.com/chubin/cheat.sh) | 命令行 | Python | 41935 | 否 | 一个只能在命令行访问的文档查询网站，使用方法就是命令行执行 curl cheat.sh 。 | 14 |
| nushell | [nushell/nushell](https://github.com/nushell/nushell) | 命令行 | Rust | 41413 | 否 | 一个命令行 Shell，语法更加合理，通过管道功能可以更加便捷地管理系统。 | 157 |
| Marker | [datalab-to/marker](https://github.com/datalab-to/marker) | 命令行 | Python | 41346 | 否 | 一个命令行工具，将 PDF、EPUB、MOBI 文档转成 Markdown 文件，必要时会进行 OCR（文字识别）。（已迁移至 datalab-to/marker） | 291 |
| 轻松传 | [schollz/croc](https://github.com/schollz/croc) | 命令行 | Go | 41264 | 否 | 局域网内的文件互传工具，只需双方打开网页，基于 WebRTC 技术。 另有命令行程序 croc，可在任意两台电脑之间传送文件。 | 289 |
| ink | [vadimdemedes/ink](https://github.com/vadimdemedes/ink) | 命令行 | TypeScript | 40420 | 否 | 使用 React 语法开发富交互的命令行应用的 JS 库。 | 52 |
| esbuild | [evanw/esbuild](https://github.com/evanw/esbuild) | 命令行 | Go | 40393 | 否 | 一个用 Go 语言写的 JS 脚本打包工具，根据作者提供的数据，打包时间仅仅是 Webpack 的几十分之一。 | 102 |
| PDFMathTranslate | [PDFMathTranslate/PDFMathTranslate](https://github.com/PDFMathTranslate/PDFMathTranslate) | 命令行 | Python | 39247 | 否 | 开源的命令行工具，使用 AI 翻译 PDF 文件，完整保留排版。（已迁移至 PDFMathTranslate/PDFMathTranslate） | 325 |
| Garage | [seaweedfs/seaweedfs](https://github.com/seaweedfs/seaweedfs) | 命令行 | Go | 36760 | 否 | 一个开源分布式对象存储工具，AWS S3 的替代品，兼容 S3 的客户端，可以建立自己的网络存储系统。类似工具还有 SeaweedFS。 | 323 |
| DeepSeek Reasonix | [esengine/DeepSeek-Reasonix](https://github.com/esengine/DeepSeek-Reasonix) | 命令行 | Go | 35863 | 否 | 专为 DeepSeek 设计的终端 AI 编程 agent，充分利用了缓存机制，可以极大降低费用，只支持 DeepSeek 的付费 API。（已归档） | 398 |
| Btop++ | [aristocratos/btop](https://github.com/aristocratos/btop) | 命令行 | C++ | 35842 | 否 | Linux 程序，在命令行实时显示系统的各种负载情况，是`top`命令的强化版。 | 188、373 |
| AionUi | [iOfficeAI/AionUi](https://github.com/iOfficeAI/AionUi) | 命令行 | TypeScript | 35026 | 否 | 开源的 Cowork 与 OpenClaw 的替代品，自动化各种电脑操作。 | 389 |
| DBX | [t8y2/dbx](https://github.com/t8y2/dbx) | 命令行 | Rust | 34600 | 否 | 轻量级跨平台的数据库管理工具，支持79余种数据库，并且可以接入 AI 与 MCP。 | 408 |
| delta | [dandavison/delta](https://github.com/dandavison/delta) | 命令行 | Rust | 33156 | 否 | `git diff`命令的代码高亮器，可以安装不同的高亮样式。 | 249 |
| algo | [trailofbits/algo](https://github.com/trailofbits/algo) | 命令行 | Python | 30581 | 否 | Wireguard 的自动化安装脚本。 | 22 |
| plausible | [plausible/analytics](https://github.com/plausible/analytics) | 命令行 | Elixir | 30222 | 否 | 一个 Google Analytics 的开源替代品，可以自己架设网站访问统计。特点是轻量级，结构简单（已迁移至 plausible/analytics） | 102 |
| Micro | [micro-editor/micro](https://github.com/micro-editor/micro) | 命令行 | Go | 30146 | 否 | 一个命令行的文本编辑器，有窗格和便签，系统资源占用少，支持 Linux 和 Windows 系统。（已迁移至 micro-editor/micro） | 110 |
| yabai | [asmvik/yabai](https://github.com/asmvik/yabai) | 命令行 | C | 29930 | 否 | macOS 系统的平铺式窗口管理器，苹果电脑命令行工作者的福音。（已迁移至 asmvik/yabai） | 184 |
| Glow | [charmbracelet/glow](https://github.com/charmbracelet/glow) | 命令行 | Go | 28508 | 否 | 一个命令行的 Markdown 阅读工具。 | 131 |
| Chat2DB | [OtterMind/Chat2DB](https://github.com/OtterMind/Chat2DB) | 命令行 | Java | 28398 | 否 | 开源的数据库管理工具，有桌面端和 Web 端，用来浏览操作各种数据库。（已迁移至 OtterMind/Chat2DB） | 298 |
| winget-cli | [microsoft/winget-cli](https://github.com/microsoft/winget-cli) | 命令行 | C++ | 26774 | 否 | 微软官方的命令行 Windows 包管理工具，估计是为了从 Linux 和 macOS 系统抢夺开发者。不知道能否最终取代 Chocolatey。 | 109 |
| Difftastic | [Wilfred/difftastic](https://github.com/Wilfred/difftastic) | 命令行 | Rust | 26430 | 否 | 一个命令行工具，可以根据不同语言的代码，对 diff 结果进行不同的高亮显示。 | 168 |
| TypeScript 7 | [microsoft/typescript-go](https://github.com/microsoft/typescript-go) | 命令行 | Go | 26003 | 否 | 微软使用 Go 语言重写了 TypeScript 编译器 tsc，据说速度可以提高10倍，参看介绍文章。 目前，TypeScript 的版本是5.8，等到这个工具稳定了，将发...（已归档） | 341 |
| kotaemon | [Cinnamon/kotaemon](https://github.com/Cinnamon/kotaemon) | 命令行 | Python | 25980 | 否 | 一个开源的本地工具，可以指定 AI 模型，与添加的文档聊天。 | 315 |
| Dub | [dubinc/dub.link](https://github.com/dubinc/dub.link) | 命令行 | TypeScript | 25354 | 否 | 一个开源的短链接服务，基于 Next.js，可以部署到 Vercel，生成自己管理的短链接。（已迁移至 dubinc/dub.link） | 233 |
| age | [FiloSottile/age](https://github.com/FiloSottile/age) | 命令行 | Go | 25075 | 否 | 一个命令行工具，使用公钥/私钥对文件进行解密和加密，用法很简单。 | 94 |
| Rust Coreutils | [uutils/coreutils](https://github.com/uutils/coreutils) | 命令行 | Rust | 24550 | 否 | Linux 系统的一些核心工具（比如`ls`、`cp`等）是由 GNU Coreutils 这个包提供的，都是使用 C 语言写的。这个项目使用 Rust 语言逐一重写这些工具... | 208 |
| superfile | [yorukot/superfile](https://github.com/yorukot/superfile) | 命令行 | Go | 24285 | 否 | 基于终端的文件管理器，支持 macOS 和 Linux。（已迁移至 yorukot/superfile） | 313 |
| Pkg | [vercel/pkg](https://github.com/vercel/pkg) | 命令行 | JavaScript | 24277 | 否 | 这个工具可以将 Node.js 应用打包成单个可执行文件，没有安装 Node.js 也能执行。（已归档） | 202 |
| oxc | [oxc-project/oxc](https://github.com/oxc-project/oxc) | 命令行 | Rust | 24030 | 否 | 一个 JavaScript 工具包，包含了多个工具（解析器、代码压缩、格式美化、类型检查等），使用 Rust 语言开发，运行速度快。（已迁移至 oxc-project/oxc） | 275 |
| OSX-KVM | [kholia/OSX-KVM](https://github.com/kholia/OSX-KVM) | 命令行 | Shell | 23930 | 否 | 通过虚拟机在 Linux 系统安装 macOS。 | 18 |
| akshare | [akfamily/akshare](https://github.com/akfamily/akshare) | 命令行 | Python | 23895 | 否 | 一个基于 Python 的开源金融数据接口库，目的是实现股票、期货等金融产品从数据采集、数据清洗到数据下载的工具，满足金融数据科学家、数据科学爱好者在数据获取方面的需求。（已迁移至 akfamily/akshare） | 97 |
| witr | [pranshuparmar/witr](https://github.com/pranshuparmar/witr) | 命令行 | Go | 23751 | 否 | 命令行工具，显示当前每个进程对应什么命令，可以用命令名或端口号查询。 | 398 |
| neofetch | [dylanaraps/neofetch](https://github.com/dylanaraps/neofetch) | 命令行 | Shell | 23593 | 否 | 一个显示 Linux 服务器信息的命令行工具。（已归档） | 11 |
| docker-slim | [slimtoolkit/slim](https://github.com/slimtoolkit/slim) | 命令行 | Go | 23562 | 否 | 一个 Docker 镜像文件的瘦身工具，据称最好情况下，可以让镜像文件体积缩小为原来的30分之一。（已迁移至 slimtoolkit/slim） | 90 |
| Lama Cleaner | [Sanster/IOPaint](https://github.com/Sanster/IOPaint) | 命令行 | Python | 23277 | 否 | 一个开源的 AI 工具，可以从图片上擦除任何不需要的物体。（已归档；已迁移至 Sanster/IOPaint） | 230 |
| GitUI | [gitui-org/gitui](https://github.com/gitui-org/gitui) | 命令行 | Rust | 22757 | 否 | 终端里面的 Git 图形界面，将各种 git 操作可视化，使用 Rust 语言开发。（已迁移至 gitui-org/gitui） | 300 |
| Ciphey | [bee-san/Ciphey](https://github.com/bee-san/Ciphey) | 命令行 | Rust | 21857 | 否 | 有时，我们有一段加密文本，但是不知道它使用什么加密方法。这个命令行工具，会根据人工智能算法，自动判断加密方法，能不能解密。（已迁移至 bee-san/Ciphey） | 122 |
| teleport | [gravitational/teleport](https://github.com/gravitational/teleport) | 命令行 | Go | 21224 | 否 | 团队登录服务器的 SSH 管理工具。 | 19 |
| RustScan | [bee-san/RustScan](https://github.com/bee-san/RustScan) | 命令行 | Rust | 21016 | 否 | 一个命令行工具，用来扫描发现某台服务器开放了哪些端口。（已迁移至 bee-san/RustScan） | 358 |
| ish | [ish-app/ish](https://github.com/ish-app/ish) | 命令行 | C | 20937 | 否 | iOS 的 Linux 虚拟机，实际运行的是 alpine linux，提供命令行 shell，可以访问网络，安装各种软件包，类似安卓平台的 Termux。 由于 iOS 平...（已迁移至 ish-app/ish） | 71 |
| ebook2audiobook | [DrewThomasson/ebook2audiobook](https://github.com/DrewThomasson/ebook2audiobook) | 命令行 | Python | 20923 | 否 | 电子书转成有声书的工具。 | 383 |
| fx | [antonmedv/fx](https://github.com/antonmedv/fx) | 命令行 | Go | 20756 | 否 | 命令行 JSON 数据的浏览工具。 | 39 |
| DB-GPT | [eosphoros-ai/DB-GPT](https://github.com/eosphoros-ai/DB-GPT) | 命令行 | Python | 20452 | 否 | 用户上传 Excel 文件，该开源工具让你与文件聊天，向它发出指令。 | 269 |
| pyvideotrans | [jianchang512/pyvideotrans](https://github.com/jianchang512/pyvideotrans) | 命令行 | Python | 20212 | 否 | 一个 Windows 应用，跟上一个软件作用相似，可以将本地视频文件的语音，翻译成另一种语言，比如英文旁白改成机器语音合成的中文。 该工具只用了 CPU，没有用到 GPU，也... | 276 |
| olmOCR | [allenai/olmocr](https://github.com/allenai/olmocr) | 命令行 | Python | 19885 | 否 | 一个使用 AI 模型进行文字识别（OCR）的 Python 工具。 | 340 |
| Carbonyl | [fathyb/carbonyl](https://github.com/fathyb/carbonyl) | 命令行 | Rust | 19636 | 否 | 一个在命令行终端运行的浏览器，基于 Chromium，但是自己调用 Skia 图形库。也就是说，它不用新建窗口，就能图形展示网页，非常厉害，参见介绍文章。 | 241 |
| APIJSON | [APIJSON/APIJSON](https://github.com/APIJSON/APIJSON) | 命令行 | Java | 18384 | 否 | 自动化接口管理工具，后端自动生成接口文档，前端可以定制任何数据、任何结构。 | 64 |
| APIJSON | [APIJSON/APIJSON](https://github.com/APIJSON/APIJSON) | 命令行 | Java | 18384 | 否 | 腾讯的官方开源项目，自动化 RESTful 接口生成。前端描述自己需要的 JSON 数据，后端自动生成接口和文档。（已迁移至 APIJSON/APIJSON） | 134 |
| navi | [denisidoro/navi](https://github.com/denisidoro/navi) | 命令行 | Rust | 17953 | 否 | 一个命令行的交互式备忘工具，你可以查阅某个命令的作用。 | 82 |
| ctop | [bcicen/ctop](https://github.com/bcicen/ctop) | 命令行 | Go | 17861 | 否 | 一个容器的终端监控界面，监控容器的运行状况，就像是容器的 top 命令。 | 225 |
| ranger | [ranger/ranger](https://github.com/ranger/ranger) | 命令行 | Python | 17486 | 否 | 一个命令行的文件管理器，支持 Vi 快捷键。 | 123 |
| Kitten TTS | [KittenML/KittenTTS](https://github.com/KittenML/KittenTTS) | 命令行 | Python | 17335 | 否 | 一个 25MB 大小的 AI 语音模型，用来从文本生成语音。只使用个人电脑 CPU，几分钟就安装完毕，通过 Python 脚本使用，好像不支持中文，参见教程。 | 360 |
| autojump | [wting/autojump](https://github.com/wting/autojump) | 命令行 | Python | 16970 | 否 | Linux 系统 cd 命令的替代工具，可以记住常用路径，然后只要输入路径的一部分即可。 | 32 |
| Chisel | [jpillora/chisel](https://github.com/jpillora/chisel) | 命令行 | Go | 16930 | 否 | 一个 Linux 命令行软件，在 HTTP 通信上建立 TCP/UDP 隧道，由服务端和客户端两部分组成。 | 321 |
| cc-connect | [chenhg5/cc-connect](https://github.com/chenhg5/cc-connect) | 命令行 | Go | 16748 | 否 | 一个开源的连接器，将各种 AI 编程工具与手机聊天软件相连。 | 388 |
| TWINT | [twintproject/twint](https://github.com/twintproject/twint) | 命令行 | Python | 16409 | 否 | 一个开源的推特数据抓取分析工具，不需要注册即可使用。另有 Instagram 的数据抓取分析工具 Osintgram。（已归档） | 218 |
| Termix | [Termix-SSH/Termix](https://github.com/Termix-SSH/Termix) | 命令行 | TypeScript | 16331 | 否 | 一个自架设的 Web 服务，用来在网页上使用 SSH 连接远程服务器，让浏览器可以进行命令行操作，参见介绍文章。（已迁移至 Termix-SSH/Termix） | 360 |
| WinApps | [winapps-org/winapps](https://github.com/winapps-org/winapps) | 命令行 | Shell | 16273 | 否 | Linux 系统运行 Windows 应用的工具，它会自动启动一个虚拟机来运行，跟 Wine 的原理不一样（它是模拟 Windows API）。 另有一个类似工具 WinBoat。 | 364 |
| duf | [muesli/duf](https://github.com/muesli/duf) | 命令行 | Go | 15434 | 否 | 磁盘空间占用统计工具，支持 Linux 和 macOS。 | 128 |
| playwright-python | [microsoft/playwright-python](https://github.com/microsoft/playwright-python) | 命令行 | Python | 15209 | 否 | 微软推出的浏览器自动化工具，特点是浏览器的控制脚本用 Python 来写。 | 129 |
| kopia | [kopia/kopia](https://github.com/kopia/kopia) | 命令行 | Go | 15179 | 否 | 一个开源的备份工具，可以把数据定时向云端做增量备份。 | 314、353 |
| Codex Security | [openai/codex-security](https://github.com/openai/codex-security) | 命令行 | TypeScript | 14888 | 否 | OpenAI 官方推出的命令行工具，用来扫描代码漏洞，基于 Codex。 | 407 |
| github-history | [pomber/git-history](https://github.com/pomber/git-history) | 命令行 | JavaScript | 13674 | 否 | 该工具提供一个用户友好的界面，查看某个文件在 GitHub 上面的编辑历史。（已迁移至 pomber/git-history） | 48 |
| Primitive Pictures | [fogleman/primitive](https://github.com/fogleman/primitive) | 命令行 | Go | 13648 | 否 | 这个工具可以将输入的图片，使用几何形状重新绘制，参见作者自述。 | 312 |
| Voice-Pro | [abus-aikorea/voice-pro](https://github.com/abus-aikorea/voice-pro) | 命令行 | Python | 13576 | 否 | AI 语音工具，具有多种功能（语音识别、翻译、语音克隆、文本转语音），属于 Whisper 模型的 Web UI。 | 336 |
| lint-md | [ruanyf/document-style-guide](https://github.com/ruanyf/document-style-guide) | 命令行 | 未知 | 13132 | 否 | 一个检查中文 Markdown 语法风格的命令行工具，比如英文字母与全角字符之间有一个空格。 | 151 |
| edge-tts | [rany2/edge-tts](https://github.com/rany2/edge-tts) | 命令行 | Python | 12944 | 否 | 一个 Python 包，使用微软的在线语音服务，将文本转成语音。 | 396 |
| gh-dash | [dlvhdr/gh-dash](https://github.com/dlvhdr/gh-dash) | 命令行 | Go | 12854 | 否 | GitHub 官方命令行客户端`gh`的插件，可以在命令行以面板形式，显示仓库的 PR 和 issue。 | 222 |
| Animated Drawings | [facebookresearch/AnimatedDrawings](https://github.com/facebookresearch/AnimatedDrawings) | 命令行 | Python | 12820 | 否 | 这个工具使用 AI 模型，将手绘的人物草图变成一段动画。（已归档） | 251 |
| gping | [orf/gping](https://github.com/orf/gping) | 命令行 | Rust | 12790 | 否 | ping 命令的替代品，带有图形界面。 | 135 |
| ttyd | [tsl0922/ttyd](https://github.com/tsl0922/ttyd) | 命令行 | C | 12762 | 否 | 这个命令行工具可以在浏览器里面，打开本机的终端窗口，让用户在浏览器执行终端命令。 | 316 |
| git-cliff | [orhun/git-cliff](https://github.com/orhun/git-cliff) | 命令行 | Rust | 12513 | 否 | 一个根据提交信息，生成 Changelog 文件的命令行工具。 | 178、319 |
| MiGPT | [idootop/mi-gpt](https://github.com/idootop/mi-gpt) | 命令行 | TypeScript | 12512 | 否 | 一个小爱音箱的命令行工具，将音箱接入 ChatGPT 和豆包，改造成专属语音助手。（已归档） | 303 |
| mas | [mas-cli/mas](https://github.com/mas-cli/mas) | 命令行 | Swift | 12453 | 否 | Mac 应用商店的命令行界面，可以用来从命令行安装 macOS App。 | 54 |
| bandwhich | [imsnif/bandwhich](https://github.com/imsnif/bandwhich) | 命令行 | Rust | 12190 | 否 | 一个命令行程序，查看当前什么程序在占用带宽，以及不同 IP 地址产生的流量。 | 314 |
| onefetch | [o2sh/onefetch](https://github.com/o2sh/onefetch) | 命令行 | Rust | 12125 | 否 | 这个命令行工具可以显示 Git 仓库的信息。 | 84、307 |
| Shiori | [go-shiori/shiori](https://github.com/go-shiori/shiori) | 命令行 | Go | 11902 | 否 | Shiori 是一个自己架设服务的网址书签管理器，使用 Go 语言编写。 | 82 |
| ReLaXed | [RelaxedJS/ReLaXed](https://github.com/RelaxedJS/ReLaXed) | 命令行 | JavaScript | 11789 | 否 | 一个将 HTML 文件转为 PDF 文件的命令行工具。 | 4 |
| bore | [ekzhang/bore](https://github.com/ekzhang/bore) | 命令行 | Rust | 11686 | 否 | 一个非常简单的命令行工具，让你轻松将内网端口暴露到互联网上。 | 215 |
| DouyinLiveRecorder | [ihmily/DouyinLiveRecorder](https://github.com/ihmily/DouyinLiveRecorder) | 命令行 | Python | 11411 | 否 | 一款免费的直播录制工具，支持录制抖音、Tiktok、快手、虎牙、斗鱼、B站、小红书等多平台的直播视频。 | 284 |
| Dufs | [sigoden/dufs](https://github.com/sigoden/dufs) | 命令行 | Rust | 11365 | 否 | 一个简单的文件服务器，可以提供静态文件服务，支持上传、下载、搜索、访问控制、webdav 等功能。 | 211 |
| Mailpit | [axllent/mailpit](https://github.com/axllent/mailpit) | 命令行 | Go | 11282 | 否 | 一个电子邮件测试工具，用来验证你的应用发送邮件是否正常，可以拦截邮件，并自带 SMTP 测试工具。 | 267 |
| imgproxy | [imgproxy/imgproxy](https://github.com/imgproxy/imgproxy) | 命令行 | Go | 11268 | 否 | 一个 Go 语言写的图片代理网关，可以代理远程图片，并且提供格式转换和大小缩放功能。 | 82 |
| nvtop | [Syllo/nvtop](https://github.com/Syllo/nvtop) | 命令行 | C | 11242 | 否 | Linux 服务器的 top 命令可以查看 CPU 的状态。nvtop 命令则是用来查看 NVidia GPU 的状态。 | 27、392 |
| ffmpeg-python | [kkroening/ffmpeg-python](https://github.com/kkroening/ffmpeg-python) | 命令行 | Python | 11031 | 否 | FFmpeg 的 Python 包装库，将复杂的命令行参数转成易用的 API。 | 150 |
| inshellisense | [microsoft/inshellisense](https://github.com/microsoft/inshellisense) | 命令行 | TypeScript | 10826 | 否 | 微软推出的命令行自动补全工具。 | 277 |
| xsv | [BurntSushi/xsv](https://github.com/BurntSushi/xsv) | 命令行 | Rust | 10820 | 否 | 一个快速、强大的 CSV 文件的命令行处理工具，使用 Rust 语言开发。（已归档） | 24 |
| ShareDrop | [ShareDropio/sharedrop](https://github.com/ShareDropio/sharedrop) | 命令行 | JavaScript | 10782 | 否 | 一个开源的 Web 应用，允许用户在局域网里通过 WebRTC 分享文件。如果不在同一局域网，可以进入同一个页面进行分享。（已迁移至 ShareDropio/sharedrop） | 308 |
| check-if-email-exists | [reacherhq/check-if-email-exists](https://github.com/reacherhq/check-if-email-exists) | 命令行 | Rust | 10685 | 否 | 一个 Rust 库，用来检查 Email 邮箱的可靠性，功能非常多，包括邮箱是否存在、是否为一次性地址、是否泄露过密码、用户有没有设置头像图片等等。 | 167 |
| fq | [wader/fq](https://github.com/wader/fq) | 命令行 | Go | 10657 | 否 | 一个命令行工具，可以方便地查看二进制文件的内容。 | 201 |
| Defuddle | [kepano/defuddle](https://github.com/kepano/defuddle) | 命令行 | TypeScript | 10582 | 否 | 一个 JS 库，从 HTML 网页代码提取内容，转成文本。 | 350 |
| hexyl | [sharkdp/hexyl](https://github.com/sharkdp/hexyl) | 命令行 | Rust | 10422 | 否 | 一个命令行的文件十六进制查看工具。它能够以不同的颜色，表示不同的字节内容。 | 44 |
| Gogh | [Gogh-Co/Gogh](https://github.com/Gogh-Co/Gogh) | 命令行 | Shell | 10393 | 否 | 一个终端窗口颜色主题的安装工具，目前有170多种配色方案可选择，支持 Linux 和 Mac。（已迁移至 Gogh-Co/Gogh） | 72 |
| q | [harelba/q](https://github.com/harelba/q) | 命令行 | Python | 10364 | 否 | 一个对 CSV 文件使用 SQL 数据查询的工具。 | 36 |
| xiaomusic | [hanxi/xiaomusic](https://github.com/hanxi/xiaomusic) | 命令行 | Python | 10239 | 否 | 小爱音箱播放本地音乐的一个工具。（已归档） | 289 |
| usql | [xo/usql](https://github.com/xo/usql) | 命令行 | Go | 10214 | 否 | 命令行如何执行 SQL 语句？每个数据库都有自己的方式，彼此不同。现在出现了一个工具 usql，提供统一的方式，在命令行下操作不同的数据库。 | 11 |
| musicbox | [darknessomi/musicbox](https://github.com/darknessomi/musicbox) | 命令行 | Python | 9877 | 否 | 网易云音乐的命令行客户端。 | 44 |
| termtosvg | [nbedos/termtosvg](https://github.com/nbedos/termtosvg) | 命令行 | Python | 9752 | 否 | 你需要录制命令行操作吗？一般的做法是录制成视频，这个工具让你可以录制成 SVG 动画。（已归档） | 13 |
| taskbook | [klaudiosinani/taskbook](https://github.com/klaudiosinani/taskbook) | 命令行 | JavaScript | 9351 | 否 | 任务管理的命令行小工具。（已迁移至 klaudiosinani/taskbook） | 18 |
| Audiblez | [santinic/audiblez](https://github.com/santinic/audiblez) | 命令行 | Python | 9175 | 否 | 这个工具可以将 Epub 电子书转成有声书，支持中文。 | 335 |
| signale | [klaudiosinani/signale](https://github.com/klaudiosinani/signale) | 命令行 | JavaScript | 9166 | 否 | 一个 Node 的日志格式库，自带16个级别，可以定制颜色和 Emoji。（已迁移至 klaudiosinani/signale） | 33 |
| AIClient-2-API | [justlovemaki/AIClient2API](https://github.com/justlovemaki/AIClient2API) | 命令行 | JavaScript | 9062 | 否 | 这个工具将 Google Gemini CLI 和 Kiro 客户端封装为本地 API 服务，提供 OpenAI 兼容接口，方便调用。（已迁移至 justlovemaki/AIClient2API） | 359 |
| Golang Security Checker | [securego/gosec](https://github.com/securego/gosec) | 命令行 | Go | 9053 | 否 | 一个开源的 Go 语言代码的安全扫描工具，静态扫描代码里面的安全漏洞。 | 171 |
| Presenterm | [mfontanini/presenterm](https://github.com/mfontanini/presenterm) | 命令行 | Rust | 9046 | 否 | 将 Markdown 文件转成幻灯片，在命令行播放的开源工具。 | 330、407 |
| websocat | [vi/websocat](https://github.com/vi/websocat) | 命令行 | Rust | 8790 | 否 | 一个命令行的 WebSocket 工具，用来跟 websocket 服务器互动，以及在本地架设 WebSocket 服务。 | 223 |
| Postgres.js | [porsager/postgres](https://github.com/porsager/postgres) | 命令行 | JavaScript | 8782 | 否 | Node.js 和 Deno 的 PostgreSQL 数据库操作库。 | 206、305 |
| scrutiny | [AnalogJ/scrutiny](https://github.com/AnalogJ/scrutiny) | 命令行 | Go | 8551 | 否 | 实时检查硬盘 S.M.A.R.T 健康状态的工具，Docker 安装，自带 Web UI。 | 251 |
| nb | [xwmx/nb](https://github.com/xwmx/nb) | 命令行 | Shell | 8512 | 否 | 一个命令行的笔记软件。 | 129 |
| pup | [ericchiang/pup](https://github.com/ericchiang/pup) | 命令行 | HTML | 8423 | 否 | 一个解析 HTML 文件的命令行工具，用法类似`jq`。 | 128 |
| cow | [cyfdecyf/cow](https://github.com/cyfdecyf/cow) | 命令行 | Go | 8389 | 否 | 一个将命令行 socks 代理转为 http 代理的工具。另一个软件 graftcp 也有类似功能。 | 40 |
| zerobrew | [zerobrewhq/zerobrew](https://github.com/zerobrewhq/zerobrew) | 命令行 | Rust | 8320 | 否 | homebrew 的替代品，号称可以将软件包的安装速度提高到5倍以上。（已迁移至 zerobrewhq/zerobrew） | 384 |
| Diffusion Bee | [brycedrennan/imaginAIry](https://github.com/brycedrennan/imaginAIry) | 命令行 | Python | 8187 | 否 | 一个 macOS 应用，将 Stable Diffusion 模型做成一个安装包，带有图形界面，号称是苹果电脑使用该模型的最容易方法。另有一个同类应用 CHARL-E，以及一... | 232 |
| term.everything | [mmulet/term.everything](https://github.com/mmulet/term.everything) | 命令行 | Go | 8135 | 否 | 一个神奇的实验软件，在 Linux 终端里面运行任何 GUI 程序，也就是字符界面运行图形界面。 | 369 |
| tailspin | [bensadeh/tailspin](https://github.com/bensadeh/tailspin) | 命令行 | Rust | 8132 | 否 | 一个命令行工具，实时高亮显示日志文件。 | 276 |
| StatiCrypt | [robinmoisson/staticrypt](https://github.com/robinmoisson/staticrypt) | 命令行 | HTML | 8089 | 否 | 这个工具可以对网页加密，生成一个新网页。打开新网页需要输入一个密码，才能看到内容。 | 311 |
| subsync | [smacke/ffsubsync](https://github.com/smacke/ffsubsync) | 命令行 | Python | 8010 | 否 | 有时，srt 字幕文件跟视频不同步，该工具可以自动让其同步。它的原理是，从视频里面检测出，何时有语音，然后将字幕与其对齐。（已迁移至 smacke/ffsubsync） | 50 |
| mcfly | [cantino/mcfly](https://github.com/cantino/mcfly) | 命令行 | Rust | 7849 | 否 | Shell 操作历史的搜索工具，提供神经网络搜索功能，可以替代 ctrl-r 快捷键。 | 299 |
| EcoPaste | [ayangweb/EcoPaste](https://github.com/ayangweb/EcoPaste) | 命令行 | Go | 7790 | 否 | 开源的多平台剪切板管理工具。 | 308 |
| gitsome | [donnemartin/gitsome](https://github.com/donnemartin/gitsome) | 命令行 | Python | 7686 | 否 | 一个 Git / GitHub 的命令行客户端，提供强大的自动补全功能。 | 45 |
| Dbmate | [amacneil/dbmate](https://github.com/amacneil/dbmate) | 命令行 | Go | 7609 | 否 | 一个轻量级的数据库迁移工具，支持各种主流数据库。 | 409 |
| htmlq | [mgdm/htmlq](https://github.com/mgdm/htmlq) | 命令行 | Rust | 7600 | 否 | 一个命令行工具，可以从 HTML 代码里面提取内容，类似于 jq 从 JSON 里面提取内容。 | 179 |
| Pyrefly | [pyrefly-org/pyrefly](https://github.com/pyrefly-org/pyrefly) | 命令行 | Rust | 7307 | 否 | Meta 公司发布的 Python 代码的类型检查器，参见介绍文章。（已迁移至 pyrefly-org/pyrefly） | 349 |
| Soft Serve | [charmbracelet/soft-serve](https://github.com/charmbracelet/soft-serve) | 命令行 | Go | 7259 | 否 | 只需在命令行执行一条命令，就能自己搭建 Git 服务器，简单易用，但是不带 Web 界面。（已归档） | 256 |
| Battery | [actuallymentor/battery](https://github.com/actuallymentor/battery) | 命令行 | Shell | 7217 | 否 | 一个 Macbook 笔记本的小工具，使得充电只能充到80%。 | 361 |
| git-quick-stats | [git-quick-stats/git-quick-stats](https://github.com/git-quick-stats/git-quick-stats) | 命令行 | Shell | 7014 | 否 | 查看 Git 仓库各种统计信息的命令行工具。（已迁移至 git-quick-stats/git-quick-stats） | 80 |
| pdf-craft | [oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft) | 命令行 | Python | 6956 | 否 | 命令行 Python 工具，用来将扫描的 PDF 文件转为 Markdown 和 EPUB，并通过 AI 进行 OCR。 | 344 |
| zlib | [heartleo/zlib](https://github.com/heartleo/zlib) | 命令行 | Go | 6933 | 否 | Go 语言编写的 Z-Library 图书馆命令行工具。 | 411、419 |
| Remove-AI-Watermarks | [wiltodelta/remove-ai-watermarks](https://github.com/wiltodelta/remove-ai-watermarks) | 命令行 | Python | 6856 | 否 | 移除 AI 图片水印的命令行工具，也是一个 Python 软件包，可见水印和不可见水印（比如谷歌的 SynthID）都能移除。 | 397 |
| dog | [ogham/dog](https://github.com/ogham/dog) | 命令行 | Rust | 6697 | 否 | 命令行的 DNS 查询工具，作用与 dig 类似，但是简化了用法和输出格式，更易于使用。 | 189 |
| AI Short Video Factory | [YILS-LIN/short-video-factory](https://github.com/YILS-LIN/short-video-factory) | 命令行 | TypeScript | 6550 | 否 | 一个开源的 Web 应用，上传视频素材，给出提示词，AI 自动生成短视频和文案。 | 361 |
| googler | [jarun/googler](https://github.com/jarun/googler) | 命令行 | Python | 6207 | 否 | 命令行搜索谷歌的工具。另外，还有一个 DuckDuckGo 的命令行客户端 ddgr。（已归档） | 57 |
| slap | [slap-editor/slap](https://github.com/slap-editor/slap) | 命令行 | JavaScript | 6185 | 否 | 一个命令行下的文本编辑器。 | 89 |
| xxh | [xxh/xxh](https://github.com/xxh/xxh) | 命令行 | Python | 6148 | 否 | 远程服务器登录的时候，往往只有 Bash 可用。这个工具可以把你本地的 Shell 环境（zsh、fish 等等）自动带到远程服务器。 | 191 |
| tiler | [nuno-faria/tiler](https://github.com/nuno-faria/tiler) | 命令行 | Python | 6063 | 否 | 一个将小图像拼成大图像的工具，设计马赛克镶嵌画的最佳工具。 | 78 |
| Send | [timvisee/send](https://github.com/timvisee/send) | 命令行 | JavaScript | 5993 | 否 | Mozilla 基金会曾经推出了一个文件分享服务，后来停止开发了。社区就接过来，做成完全的开源版，现在可以自己搭建，并且有 Web、命令行和安卓等各种客户端。 | 160 |
| Clipboard | [Slackadays/Clipboard](https://github.com/Slackadays/Clipboard) | 命令行 | C++ | 5963 | 否 | 一个命令行工具，用来将内容放入/取出系统剪贴板。 | 247 |
| SQL Chat | [sqlchat/sqlchat](https://github.com/sqlchat/sqlchat) | 命令行 | TypeScript | 5859 | 否 | 一个 Web 应用，使用自然语言查询数据库，底层使用 OpenAI 的 API 将自然语言转成 SQL，支持 MySQL 和 PostgreSQL，代码开源。（已迁移至 sqlchat/sqlchat） | 248 |
| imagededup | [idealo/imagededup](https://github.com/idealo/imagededup) | 命令行 | Python | 5699 | 否 | 一个基于 Python 的找出重复图片的工具，支持多种查重算法。 | 81 |
| try | [binpash/try](https://github.com/binpash/try) | 命令行 | Shell | 5523 | 否 | 一个 Linux 沙盒程序，让你在更改系统（比如安装程序或运行脚本）之前，先在沙盒中运行命令并检查效果。 | 274 |
| gitlogue | [unhappychoice/gitlogue](https://github.com/unhappychoice/gitlogue) | 命令行 | Rust | 5320 | 否 | 这个工具可以将 Git 仓库的提交历史，在终端里面以动画形式重现，甚至可以显示为屏保。 | 392 |
| webssh | [huashengdun/webssh](https://github.com/huashengdun/webssh) | 命令行 | Python | 5161 | 否 | 开源工具，可以通过浏览器进行远程服务器 SSH 登录。 | 65 |
| Kyanos | [hengyoush/kyanos](https://github.com/hengyoush/kyanos) | 命令行 | C | 5089 | 否 | 一个命令行的网络流量采集和分析工具，具有较强的数据过滤和分析能力。 | 331 |
| Vulture | [jendrikseipp/vulture](https://github.com/jendrikseipp/vulture) | 命令行 | Python | 5067 | 否 | 一个 Python 的静态代码检查工具，可以发现没有用到的代码。 | 160 |
| SSH3 | [francoismichel/ssh3](https://github.com/francoismichel/ssh3) | 命令行 | Go | 5011 | 否 | 使用 QUIC + TLS 重新实现的 SSH 加密登陆工具，支持 UDP 端口转发。 | 294 |
| YouPlot | [red-data-tools/YouPlot](https://github.com/red-data-tools/YouPlot) | 命令行 | Ruby | 4882 | 否 | 一个命令行工具，可以在终端显示图形。 | 265 |
| stt | [jianchang512/stt](https://github.com/jianchang512/stt) | 命令行 | Python | 4868 | 否 | 离线运行的本地语音识别转文字工具，基于 fast-whisper 模型。 | 285 |
| gitmoji-cli | [carloscuesta/gitmoji-cli](https://github.com/carloscuesta/gitmoji-cli) | 命令行 | JavaScript | 4828 | 否 | 在 git commit message 里面使用 emoji 的工具。 | 49 |
| X-CMD | [x-cmd/x-cmd](https://github.com/x-cmd/x-cmd) | 命令行 | Awk | 4784 | 否 | 一个命令行工具集，一键启用 1000+ CLI 工具，跨平台，支持 AI 功能。 | 367 |
| Pipet | [bjesus/pipet](https://github.com/bjesus/pipet) | 命令行 | Go | 4778 | 否 | 一个从 HTML/JSON 提取数据的命令行工具，可以跟 curl 搭配使用。 | 333 |
| netwatch | [matthart1983/netwatch](https://github.com/matthart1983/netwatch) | 命令行 | Rust | 4726 | 否 | 终端里的网络诊断工具，实时抓包并解码，显示每个连接属于哪个进程。 | 423 |
| stable-diffusion-videos | [nateraw/stable-diffusion-videos](https://github.com/nateraw/stable-diffusion-videos) | 命令行 | Python | 4709 | 否 | 用户提供两张图片，这个工具使用开源的 Stable Diffusion 模型，生成一段视频，内容是图片 A 逐渐变成图片 B。 | 258 |
| percollate | [danburzo/percollate](https://github.com/danburzo/percollate) | 命令行 | JavaScript | 4706 | 否 | 命令行抓取网页，生成 PDF 文件的工具。 | 28 |
| trash-cli | [andreafrancia/trash-cli](https://github.com/andreafrancia/trash-cli) | 命令行 | Python | 4682 | 否 | 一个 Linux 命令行程序，提供回收箱功能，保存已删除的文件，以备将来恢复，参考介绍文章。 | 408 |
| Code2Flow | [scottrogowski/code2flow](https://github.com/scottrogowski/code2flow) | 命令行 | Python | 4628 | 否 | 这个工具自动分析代码，生成函数调用的流程图，即可视化显示所有函数的调用路径，支持 Python、Javascript、Ruby 和 PHP 等语言。 | 194 |
| proselint | [amperser/proselint](https://github.com/amperser/proselint) | 命令行 | JavaScript | 4613 | 否 | 一个命令行程序，用来检查英文文章是否有语义错误。 | 120 |
| Depix | [spipm/Depixelization_poc](https://github.com/spipm/Depixelization_poc) | 命令行 | Python | 4540 | 否 | 发布图片时，很多人喜欢使用马赛克隐去敏感信息，这个工具可以将打马赛克的文字还原。所以，隐藏信息尽量不要使用马赛克，最好是覆盖掉。（已归档；已迁移至 spipm/Depixelization_poc） | 138 |
| redis-shake | [tair-opensource/RedisShake](https://github.com/tair-opensource/RedisShake) | 命令行 | Go | 4458 | 否 | 阿里巴巴开源的工具，用于 Redis 实例间数据迁移与清洗。（已迁移至 tair-opensource/RedisShake） | 225 |
| python-uncompyle6 | [rocky/python-uncompyle6](https://github.com/rocky/python-uncompyle6) | 命令行 | Python | 4341 | 否 | Python 反编译工具，可以将 Python 字节码 pyc 文件反编译回源码 py 文件。 | 43 |
| bild | [anthonynsimon/bild](https://github.com/anthonynsimon/bild) | 命令行 | Go | 4221 | 否 | 一个图像处理的命令行工具，Go 语言编写。可以通过命令行参数，调节亮度、饱和度、模糊、锐化等。 | 72 |
| lsix | [hackerb9/lsix](https://github.com/hackerb9/lsix) | 命令行 | Shell | 4175 | 否 | 命令行查看图片的工具。 | 42 |
| 特斯拉灯光秀 | [teslamotors/light-show](https://github.com/teslamotors/light-show) | 命令行 | Python | 4103 | 否 | 一个很好玩的项目，让特斯拉汽车表演一段灯光秀，还能配乐，需要用到一个叫做 xlights 的工具。 | 193 |
| rebound | [shobrook/rebound](https://github.com/shobrook/rebound) | 命令行 | Python | 4101 | 否 | 有人终于把这个工具写出来了，一旦 Python 或 JS 脚本报错，就到 Stack Overflow 取回报错信息的解释。 | 2 |
| Sourcebot | [sourcebot-dev/sourcebot](https://github.com/sourcebot-dev/sourcebot) | 命令行 | Python | 4068 | 否 | 开源的代码搜索工具，可以快速对代码建立索引。 | 333 |
| Toolong | [Textualize/toolong](https://github.com/Textualize/toolong) | 命令行 | Python | 3970 | 否 | 一个终端工具，可以查看和搜索非常长的文本文件（比如日志）。 | 294、303 |
| youtube | [kkdai/youtube](https://github.com/kkdai/youtube) | 命令行 | Go | 3957 | 否 | 一个 Go 语言写的 Youtube 视频下载工具，youtube-dl 的替代品。 | 132 |
| dsq | [multiprocessio/dsq](https://github.com/multiprocessio/dsq) | 命令行 | Go | 3861 | 否 | 一个命令行工具，可以对 JSON、CSV、Excel 等格式的文件执行 SQL 查询语句。 | 196 |
| doxx | [bgreenwell/doxx](https://github.com/bgreenwell/doxx) | 命令行 | Rust | 3807 | 否 | 终端查看 docx 文件的命令行工具。 | 362 |
| ox | [curlpipe/ox](https://github.com/curlpipe/ox) | 命令行 | Rust | 3770 | 否 | 一个命令行的代码编辑器，具有部分 IDE 功能，使用 Rust 语言编写。 | 133 |
| joshuto | [kamiyaa/joshuto](https://github.com/kamiyaa/joshuto) | 命令行 | Rust | 3751 | 否 | Linux 命令行下使用的文件管理器。类似的软件还有 nnn。 | 215 |
| catt | [skorokithakis/catt](https://github.com/skorokithakis/catt) | 命令行 | Python | 3738 | 否 | 一个命令行工具，可以用一条命令，将大量流媒体网站的视频投屏到电视机，前提是电视机需要支持 Chromecast。 | 200 |
| LandPPT | [sligter/LandPPT](https://github.com/sligter/LandPPT) | 命令行 | Python | 3677 | 否 | 自搭建的 PPT 生成平台，支持多种 AI 模型，将文档内容转换为 PPT。 | 359 |
| Rsync time backup | [laurent22/rsync-time-backup](https://github.com/laurent22/rsync-time-backup) | 命令行 | Shell | 3612 | 否 | 一个命令行工具，类似于苹果的 Time Machine 备份工具，对文件和目录进行增量备份，以后可以恢复到任意时点。它支持跨平台使用。 | 262 |
| gitqlite | [patrickdevivo/askgit](https://github.com/patrickdevivo/askgit) | 命令行 | Rust | 3519 | 否 | 使用 SQL 语法查询 Git 仓库的工具，比如`SELECT * FROM commits`。（已迁移至 patrickdevivo/askgit） | 115 |
| kb | [gnebbia/kb](https://github.com/gnebbia/kb) | 命令行 | Python | 3436 | 否 | 一个极简的命令行笔记管理软件。 | 126 |
| Crunch | [chrissimpkins/Crunch](https://github.com/chrissimpkins/Crunch) | 命令行 | Python | 3426 | 否 | 一个效果非常好的 PNG 图片压缩工具。 | 7 |
| docker-rollout | [wowu/docker-rollout](https://github.com/wowu/docker-rollout) | 命令行 | Shell | 3404 | 否 | 这个工具可以不停机更新 Docker Compose 里面的某个服务。原理是同时新建两个实例，用已更新的实例替换未更新的实例。 | 251 |
| trurl | [curl/trurl](https://github.com/curl/trurl) | 命令行 | Perl | 3389 | 否 | curl 的作者 Daniel Stenberg 新写的命令行工具，用来解析和操作 URL。 | 267 |
| Frogmouth | [Textualize/frogmouth](https://github.com/Textualize/frogmouth) | 命令行 | Python | 3333 | 否 | 命令行的 Markdown 阅读器。 | 294 |
| gobang | [TaKO8Ki/gobang](https://github.com/TaKO8Ki/gobang) | 命令行 | Rust | 3326 | 否 | 一个命令行的数据库管理软件，支持 MySQL、PostgreSQL、SQLite。 | 184 |
| Vnt | [vnt-dev/vnt](https://github.com/vnt-dev/vnt) | 命令行 | Rust | 3311 | 否 | 一个开源工具，将不同网络下的多个设备虚拟到一个局域网下，类似与 tailscale、zerotier、n2n。（已迁移至 vnt-dev/vnt） | 300 |
| tinytetris | [taylorconor/tinytetris](https://github.com/taylorconor/tinytetris) | 命令行 | C++ | 3304 | 否 | 命令行游戏“俄罗斯方块”，使用 C++ 编写，代码较为简单，可供学习。 | 56 |
| termgraph | [mkaz/termgraph](https://github.com/mkaz/termgraph) | 命令行 | Python | 3300 | 否 | termgraph 是一个命令行脚本，可以在命令行画出柱状图。 | 18 |
| Archivy | [archivy/archivy](https://github.com/archivy/archivy) | 命令行 | Python | 3286 | 否 | 一个开源的知识库软件，可以自己本地架设，管理个人笔记。 | 145 |
| dblab | [danvergara/dblab](https://github.com/danvergara/dblab) | 命令行 | Go | 3272 | 否 | 开源的数据库终端管理器，可以作为常见数据库的命令行终端客户端。 | 304 |
| Mailwind | [soheilpro/mailwind](https://github.com/soheilpro/mailwind) | 命令行 | JavaScript | 3179 | 否 | 一个命令行工具，可以将使用 Tailwind CSS 的网页转成电子邮件专用的网页，省却了为电子邮件写样式的麻烦。 | 204 |
| hiSHtory | [ddworken/hishtory](https://github.com/ddworken/hishtory) | 命令行 | Go | 3139 | 否 | 一个强大的 Shell 操作历史的搜索工具，可以替代 Bash 内置的 ctrl-r 搜索。 | 263 |
| Chaterm | [chaterm/Chaterm](https://github.com/chaterm/Chaterm) | 命令行 | TypeScript | 3124 | 否 | 带有 AI 功能的智能终端工具，可以用自然语言完成命令行操作。 | 379 |
| weathr | [Veirt/weathr](https://github.com/Veirt/weathr) | 命令行 | Rust | 3116 | 否 | 一个终端应用，用来查看指定地点的天气，以动画形式展示。 | 386 |
| prose | [jdkato/prose](https://github.com/jdkato/prose) | 命令行 | Go | 3102 | 否 | Go 语言写的自然语言处理工具，目前只能处理英语。 | 16 |
| aminal | [liamg/darktile](https://github.com/liamg/darktile) | 命令行 | Go | 3080 | 否 | 一个使用 Go 语言开发的命令行终端模拟器。（已迁移至 liamg/darktile） | 38 |
| 文译 | [BigDawnGhost/wenyi](https://github.com/BigDawnGhost/wenyi) | 命令行 | Python | 3068 | 否 | 一个命令行工具，使用大模型（默认是 DeepSeek）翻译 epub 文件。 | 403 |
| nrm | [Pana/nrm](https://github.com/Pana/nrm) | 命令行 | TypeScript | 3014 | 否 | 一个命令行小工具，用来管理和切换 npm 仓库地址，类似的工具还有 prm-cli。 | 245 |
| Gitu | [altsem/gitu](https://github.com/altsem/gitu) | 命令行 | Rust | 2995 | 否 | 一个基于终端的 Git 图形客户端，比较清晰简单。 | 409 |
| Convoy | [frain-dev/convoy](https://github.com/frain-dev/convoy) | 命令行 | Go | 2898 | 否 | 开源的 Webhooks 网关，自带管理后台，具有重试、速率限制、静态 IP、熔断等大量功能。 | 256 |
| webtty | [maxmcd/webtty](https://github.com/maxmcd/webtty) | 命令行 | Go | 2813 | 否 | 一个使用 WebRTC 协议分享命令行对话的工具，特点就是点对点的分享，不需要中间代理，而且可以在浏览器之中使用。 | 35 |
| CrossPaste | [CrossPaste/crosspaste-desktop](https://github.com/CrossPaste/crosspaste-desktop) | 命令行 | Rust | 2810 | 否 | 一个开源的桌面程序，跨设备的通用粘贴板，可以把 Windows 的内容粘贴到 Mac。 | 313 |
| Gonzo | [control-theory/gonzo](https://github.com/control-theory/gonzo) | 命令行 | Go | 2806 | 否 | 基于终端的日志文件查看工具。 | 363 |
| octopus | [bestruirui/octopus](https://github.com/bestruirui/octopus) | 命令行 | TypeScript | 2765 | 否 | 个人用户的大模型 API 聚合工具，支持接入多个模型供应商，提供负载均衡、分组名称、使用量统计等功能。 | 379 |
| git-split-diffs | [banga/git-split-diffs](https://github.com/banga/git-split-diffs) | 命令行 | TypeScript | 2749 | 否 | 这个命令行工具可以将代码 diff 显示为类似 GitHub 的样子。 | 161 |
| Open Agent SDK | [codeany-ai/open-agent-sdk-typescript](https://github.com/codeany-ai/open-agent-sdk-typescript) | 命令行 | TypeScript | 2743 | 否 | 基于 Claude Code 源码实现的 claude-agent-sdk 的开源替代品，用于 AI Agent 的开发，完全兼容原始接口，不依赖本地 cli 进程。（已迁移至 codeany-ai/open-agent-sdk-typescript） | 391 |
| hiper | [pod4g/hiper](https://github.com/pod4g/hiper) | 命令行 | JavaScript | 2710 | 否 | 一个查看网页加载性能的命令行程序。 | 10 |
| video-object-removal | [zllrunning/video-object-removal](https://github.com/zllrunning/video-object-removal) | 命令行 | Python | 2708 | 否 | 这个工具使用机器学习算法，去除视频里面的运动物体。 | 69 |
| git-who | [sinclairtarget/git-who](https://github.com/sinclairtarget/git-who) | 命令行 | Go | 2675 | 否 | 一个开源的命令行工具，显示 Git 仓库的提交者统计。 | 342 |
| PG Back Web | [eduardolat/pgbackweb](https://github.com/eduardolat/pgbackweb) | 命令行 | Go | 2667 | 否 | 一个带有 Web 界面的 PostgreSQL 备份工具。 | 326 |
| somo | [theopfr/somo](https://github.com/theopfr/somo) | 命令行 | Rust | 2632 | 否 | 在 Linux 终端查看端口占用情况的工具。 | 352 |
| story-flicks | [alecm20/story-flicks](https://github.com/alecm20/story-flicks) | 命令行 | Python | 2623 | 否 | 一个开源的 AI 工具，一句话生成故事短视频。 | 335 |
| wee-slack | [wee-slack/wee-slack](https://github.com/wee-slack/wee-slack) | 命令行 | Python | 2621 | 否 | 一个 Slack 的命令行客户端。 | 43 |
| meta | [gitkb/meta](https://github.com/gitkb/meta) | 命令行 | Rust | 2600 | 否 | 一个管理多 Git 仓库的工具，它可以让关联项目不必放在一个 monorepo 里面，而是作为多个独立仓库进行统一管理。 | 423 |
| GoTTY | [sorenisanerd/gotty](https://github.com/sorenisanerd/gotty) | 命令行 | TypeScript | 2584 | 否 | 一个 Go 应用，将命令行程序在 Web 端输出。比如，通过它在命令行执行`top`命令，就可以在网页上实时看到`top`的命令行输出。 | 163 |
| DockFlare | [ChrispyBacon-dev/DockFlare](https://github.com/ChrispyBacon-dev/DockFlare) | 命令行 | Python | 2524 | 否 | Cloudflare Tunnel 的开源管理工具。 如果内网有多个 Docker 容器，通过 Cloudflare Tunnel 向外网开放，DockFlare 可以对它们... | 350 |
| DNS Performance Test | [cleanbrowsing/dnsperftest](https://github.com/cleanbrowsing/dnsperftest) | 命令行 | Shell | 2513 | 否 | DNS 响应时间的命令行比较脚本。 | 1 |
| f2 | [ayoisaiah/f2](https://github.com/ayoisaiah/f2) | 命令行 | Go | 2468 | 否 | 一个命令行的文件批量改名工具，功能较强，参见介绍文章。 | 350 |
| pastel | [vadimdemedes/pastel](https://github.com/vadimdemedes/pastel) | 命令行 | TypeScript | 2413 | 否 | 一个基于 React 和 Ink 的命令行应用开发框架。 | 60 |
| boss-agent-cli | [can4hou6joeng4/boss-agent-cli](https://github.com/can4hou6joeng4/boss-agent-cli) | 命令行 | Python | 2412 | 否 | BOSS 直聘 + 智联招聘的命令行工具，可以搜索/查看岗位，求职者 + 招聘者两种角色都可以使用，支持接入 AI Agent。 | 396 |
| mdcat | [swsnr/mdcat](https://github.com/swsnr/mdcat) | 命令行 | Rust | 2406 | 否 | 一个`cat`命令的替代品，可以在命令行显示 Markdown 文件渲染后的内容。（已归档） | 286 |
| TokenTracker | [xiufengsun/TokenTracker](https://github.com/xiufengsun/TokenTracker) | 命令行 | JavaScript | 2404 | 否 | 生成本地的 Token 消耗统计报表，支持多种 Agent（Claude Code、Codex、Cursor、Gemini、Kiro、OpenCode、OpenClaw 和...（已迁移至 xiufengsun/TokenTracker） | 393 |
| Autodoc | [context-labs/autodoc](https://github.com/context-labs/autodoc) | 命令行 | TypeScript | 2376 | 否 | 使用 LLM 模型自动生成代码文档。作者的想法是将它加入持续构建，每次代码变更，就会同时自动更新文档。 | 251 |
| MarkPDFDown | [MarkPDFdown/markpdfdown](https://github.com/MarkPDFdown/markpdfdown) | 命令行 | Python | 2339 | 否 | 基于大模型的 PDF 转 Markdown 工具，实现文档结构化转换。（已迁移至 MarkPDFdown/markpdfdown） | 342 |
| sqlite-utils | [simonw/sqlite-utils](https://github.com/simonw/sqlite-utils) | 命令行 | Python | 2296 | 否 | 一个命令行工具，可以直接对 SQLite 数据库执行 SQL 查询。 | 201 |
| hat.sh | [sh-dv/hat.sh](https://github.com/sh-dv/hat.sh) | 命令行 | JavaScript | 2293 | 否 | 一个开源的网页工具，可以离线使用，使用 AES-256-GCM 算法对文件进行本地的加密和解密。 | 65 |
| Nping | [hanshuaikang/NBping](https://github.com/hanshuaikang/NBping) | 命令行 | Rust | 2261 | 否 | Rust 语言开发的 Ping 工具，支持多个地址并发 Ping，并附带实时折线图展示。（已迁移至 hanshuaikang/NBping） | 332 |
| 命令行 2048 游戏 | [plibither8/2048.cpp](https://github.com/plibither8/2048.cpp) | 命令行 | C++ | 2242 | 否 | C++ 编写的2048游戏。 | 27 |
| Agent Safehouse | [eugene1g/agent-safehouse](https://github.com/eugene1g/agent-safehouse) | 命令行 | Shell | 2204 | 否 | 一个 macOS 沙箱工具，用来在沙箱里运行 AI 编程工具。 | 388 |
| isd | [kainctl/isd](https://github.com/kainctl/isd) | 命令行 | Python | 2167 | 否 | 用户友好的 systemd 操作工具，会提供命令行菜单供选择，参见教程。（已迁移至 kainctl/isd） | 336 |
| c8 | [bcoe/c8](https://github.com/bcoe/c8) | 命令行 | JavaScript | 2131 | 否 | 一个 Node.js 的命令行工具，可以生成当前脚本的代码覆盖报告，即哪些代码是实际执行的，哪些没有执行。 | 92 |
| gitbase | [src-d/gitbase](https://github.com/src-d/gitbase) | 命令行 | Go | 2080 | 否 | 该工具允许使用 SQL 语法查询 Git 仓库。 | 34 |
| OnlyOffice Web | [ranuts/document](https://github.com/ranuts/document) | 命令行 | TypeScript | 2075 | 是 | 这个项目把 OnlyOffice 转成了 WASM 文件，不需要服务器，浏览器纯前端就能查看/编辑 Word、Excel、PowerPoint 文档，在线试用。 | 356 |
| Ethersync | [teamtype/teamtype](https://github.com/teamtype/teamtype) | 命令行 | Rust | 2008 | 否 | 一个同步服务器，使用者安装后，再选择它的编辑器插件（NeoVim/VScode/Web），就可以实现编辑器同步。（已迁移至 teamtype/teamtype） | 359 |
| ibis | [themsaid/ibis](https://github.com/themsaid/ibis) | 命令行 | PHP | 2006 | 否 | 一个使用 PHP 写的命令行工具，可以把 Markdown 源文件转成 PDF 格式的电子书。 | 133、260 |
| gita | [nosarthur/gita](https://github.com/nosarthur/gita) | 命令行 | Python | 1979 | 否 | git 命令只能用于一个库，而这个工具可以一条命令管理多个 git 仓库。 | 47 |
| guietta | [alfiopuglisi/guietta](https://github.com/alfiopuglisi/guietta) | 命令行 | Python | 1949 | 否 | 一个 Python 工具，用来生成简单的图形界面。 | 115 |
| Reconya | [Dyneteq/reconya](https://github.com/Dyneteq/reconya) | 命令行 | Go | 1945 | 否 | 一个需要自搭建的工具，通过 Web 界面，查看局域网内所有设备和可用端口，参考介绍文章。 | 407 |
| hostyoself | [schollz/hostyoself](https://github.com/schollz/hostyoself) | 命令行 | Go | 1845 | 否 | 一个开源工具，可以架设服务，连接本地计算机，让其他人可以通过互联网访问本地的文件夹和文件。 | 69 |
| killport | [jkfran/killport](https://github.com/jkfran/killport) | 命令行 | Rust | 1843 | 否 | 一个 Rust 语言写的命令行程序，可以杀死占用指定端口的进程。 | 263 |
| sqlite-tui | [mathaou/termdbms](https://github.com/mathaou/termdbms) | 命令行 | Go | 1820 | 否 | 命令行的 SQLite 数据库查看器。（已迁移至 mathaou/termdbms） | 178 |
| yt-fts | [NotJoeMartinez/yt-fts](https://github.com/NotJoeMartinez/yt-fts) | 命令行 | Python | 1816 | 否 | 一个 Python 脚本，下载某个 Youtube 频道的所有视频字幕文件，建立全文搜索。 | 309 |
| Termpair | [cs01/termpair](https://github.com/cs01/termpair) | 命令行 | Rust | 1782 | 否 | 一个远程终端控制工具。用户在一个终端窗口中，启动这个工具，它会返回一个链接，使用这个链接就能在其它计算机的浏览器里面，控制原始的终端窗口。 | 163 |
| Musicn | [zonemeen/musicn](https://github.com/zonemeen/musicn) | 命令行 | TypeScript | 1766 | 否 | 下载高质量音乐的命令行工具，支持 flac、mp3 格式。 | 206 |
| mdq | [yshavit/mdq](https://github.com/yshavit/mdq) | 命令行 | Rust | 1760 | 否 | 一个从 Markdown 文件提取信息的命令行工具，类似 处理 Markdown 文件的 jq 命令。 | 339 |
| dnsglobe | [514-labs/dnsglobe](https://github.com/514-labs/dnsglobe) | 命令行 | Rust | 1738 | 否 | 一个命令行工具，对全球34个公共 DNS 进行测速，找出到你速度最快的 DNS 服务器。 | 419 |
| Karpor | [KusionStack/karpor](https://github.com/KusionStack/karpor) | 命令行 | Go | 1727 | 否 | 开源的 Kubernetes 可视化工具，提供搜索、洞察、AI 等能力。 | 327 |
| imgdiff | [n7olkachev/imgdiff](https://github.com/n7olkachev/imgdiff) | 命令行 | Go | 1698 | 否 | 比较两张图片差异的命令行工具。 | 139 |
| HubFS | [winfsp/hubfs](https://github.com/winfsp/hubfs) | 命令行 | Go | 1690 | 否 | 这个工具支持把 Git 仓库挂载到文件系统，然后就能像常规目录那样访问该仓库，包括读取各个分支和历史提交。它同时支持 Windows、Mac 和 Linux。 | 203 |
| vdx | [yuanqing/vdx](https://github.com/yuanqing/vdx) | 命令行 | TypeScript | 1658 | 否 | 一个命令行的视频处理工具，属于 FFmpeg 的包装库，提供简单易用的语法格式。 | 131 |
| veinmind-tools | [chaitin/veinmind-tools](https://github.com/chaitin/veinmind-tools) | 命令行 | Go | 1657 | 否 | 这个工具可以检查 Docker 镜像文件是否存在安全问题。 | 216 |
| nodebook | [netgusto/nodebook](https://github.com/netgusto/nodebook) | 命令行 | Go | 1636 | 否 | 一般情况下，Node REPL 环境只能在命令行使用。这个工具起了一个服务，让你在浏览器里就能使用 REPL 环境。 | 24 |
| Systemd manager tui | [matheus-git/systemd-manager-tui](https://github.com/matheus-git/systemd-manager-tui) | 命令行 | Rust | 1610 | 否 | 一个通过终端界面管理 Systemd 服务的工具。 | 386 |
| go-mitmproxy | [lqqyt2423/go-mitmproxy](https://github.com/lqqyt2423/go-mitmproxy) | 命令行 | Go | 1607 | 否 | Go 语言写的中间人拦截工具，可以拦截 HTTPS 通信，带有插件扩展功能和 Web 界面。 | 200 |
| ervy | [chunqiuyiyu/ervy](https://github.com/chunqiuyiyu/ervy) | 命令行 | JavaScript | 1601 | 否 | 命令行打印图表的库。 | 33 |
| DarkFlare | [doxx/darkflare](https://github.com/doxx/darkflare) | 命令行 | Go | 1599 | 否 | 一个命令行工具，在 CDN 上，将 TCP 流量伪装成 HTTPS 流量传输。 | 352 |
| ffmpeg webCLI | [tejaswigowda/ffmpeg-webCLI](https://github.com/tejaswigowda/ffmpeg-webCLI) | 命令行 | JavaScript | 1485 | 否 | 一个基于网页的视频编辑器，全部离线操作，底层是 ffmpeg.wasm。 | 400 |
| endlessh-go | [shizunge/endlessh-go](https://github.com/shizunge/endlessh-go) | 命令行 | Go | 1477 | 否 | 一个抵御恶意的 SSH 登陆的工具，它不会阻断那些请求，而是让它们一直处在等待状态，从而增加对方的成本。它支持 Grafana 面板。 | 412 |
| LibreDB Studio | [libredb/libredb-studio](https://github.com/libredb/libredb-studio) | 命令行 | TypeScript | 1430 | 否 | 在浏览器里面使用的开源 SQL IDE，可以连接各种数据库。 | 409 |
| capcut-cli | [renezander030/capcut-cli](https://github.com/renezander030/capcut-cli) | 命令行 | JavaScript | 1426 | 否 | 剪映（capcut）的非官方命令行工具，在终端里面创建/编辑视频。 | 413 |
| starcharts | [caarlos0/starcharts](https://github.com/caarlos0/starcharts) | 命令行 | Go | 1423 | 否 | 一个开源工具，可以查看 GitHub 仓库的 Star 变化情况，生成折线图。 | 75 |
| Weavon | [weavon/weavon](https://github.com/weavon/weavon) | 命令行 | Rust | 1421 | 否 | 一个命令行工具，用来转换文档格式，支持 Markdown、Word、HTML、LaTeX、PDF 等数十种格式互转，可以充当 Pandoc 的替代品。 | 423 |
| Docutranslate | [xunbu/docutranslate](https://github.com/xunbu/docutranslate) | 命令行 | Python | 1405 | 否 | 一个 Python 写的 Web 工具，通过 AI 模型翻译各种格式的文档文件。 | 372 |
| mintotp | [susam/mintotp](https://github.com/susam/mintotp) | 命令行 | Python | 1401 | 否 | 一个 Python 的二因素认证时间码工具，代码很简单，只有20行。 | 83 |
| Continuous Claude | [AnandChowdhary/continuous-claude](https://github.com/AnandChowdhary/continuous-claude) | 命令行 | Shell | 1384 | 否 | 一个命令行工具，可以对同一个任务循环运行 Claude Code，允许指定运行次数。 | 374 |
| Bilibili RAG | [via007/bilibili-rag](https://github.com/via007/bilibili-rag) | 命令行 | Python | 1374 | 否 | 基于 RAG 技术的开源工具，用来检索 B 站的长视频。它自动拉取视频内容，进行语音转文字，构建向量索引，从而可以对视频提问、语义搜索、快速定位。 | 384 |
| KULA | [c0m4r/kula](https://github.com/c0m4r/kula) | 命令行 | Go | 1360 | 否 | Linux 服务器的监控工具，只有一个二进制文件。 | 388 |
| sttr | [abhimanyu003/sttr](https://github.com/abhimanyu003/sttr) | 命令行 | Go | 1350 | 否 | 一个跨平台的命令行工具，用途是提供尽可能多的字符串相关操作，比如计算字数、MD5 哈希、提取 Email 地址等等。 | 229 |
| moffee | [wbopan/moffee](https://github.com/wbopan/moffee) | 命令行 | Python | 1329 | 否 | 一个命令行工具，使用 Markdown 格式制作和展示幻灯片。（已迁移至 wbopan/moffee） | 326 |
| Chanify | [chanify/chanify](https://github.com/chanify/chanify) | 命令行 | Go | 1322 | 否 | 一个开源的 iOS 设备消息推送工具，分为服务器和 iOS App 两个部分。安装以后，可以将文本/图片/文件等各种消息推送到 iOS 设备。 | 159 |
| quien | [retlehs/quien](https://github.com/retlehs/quien) | 命令行 | Go | 1322 | 否 | 查询域名信息的终端工具，提供清晰易用的界面。 | 394 |
| WeChat Download API | [tmwgsicp/wechat-download-api](https://github.com/tmwgsicp/wechat-download-api) | 命令行 | Python | 1304 | 否 | 开源的微信公众号转 RSS 工具。 | 389 |
| XLite | [x2bool/xlite](https://github.com/x2bool/xlite) | 命令行 | Rust | 1299 | 否 | 这个工具可以将 Excel 表格文件导入 SQLite，使用 SQL 进行查询。 | 219 |
| Web2pdf | [dvcoolarun/web2pdf](https://github.com/dvcoolarun/web2pdf) | 命令行 | Python | 1294 | 否 | 一个命令行工具，将网页保存成 PDF 文件，有很多增强功能（自定义样式、生成目录等）。 | 329 |
| cmd-wrapped | [YiNNx/cmd-wrapped](https://github.com/YiNNx/cmd-wrapped) | 命令行 | Rust | 1285 | 否 | 这个工具可以读取你的命令行操作的历史记录，生成一份年度总结。支持 Zsh 和 Bash，并可指定年份。 | 285 |
| Docker 镜像拉取工具 | [topcss/docker-pull-tar](https://github.com/topcss/docker-pull-tar) | 命令行 | Python | 1251 | 否 | 该工具用于下载 Docker 镜像，无需 Docker 环境，支持自定义仓库地址，配置国内镜像源。 | 334 |
| aTrain | [aTrainTranscription/aTrain](https://github.com/aTrainTranscription/aTrain) | 命令行 | Python | 1250 | 否 | 一个跨平台、图形界面的自动语音识别工具，基于 Whisper 模型，支持识别50多种语言，参见介绍文章。（已迁移至 aTrainTranscription/aTrain） | 349 |
| Subtitle Translator | [rockbenben/subtitle-translator](https://github.com/rockbenben/subtitle-translator) | 命令行 | TypeScript | 1238 | 否 | 一个开源的字幕翻译工具，提供多种翻译接口，可以在线体验。 | 344 |
| checkmake | [checkmake/checkmake](https://github.com/checkmake/checkmake) | 命令行 | Go | 1222 | 否 | 一个检查 Makefile 文件有没有错误的工具。（已迁移至 checkmake/checkmake） | 228 |
| YouTube TUI | [Siriusmart/youtube-tui](https://github.com/Siriusmart/youtube-tui) | 命令行 | Rust | 1212 | 否 | YouTube 的终端客户端，在命令行操作 YouTube。 | 364 |
| vet | [vet-run/vet](https://github.com/vet-run/vet) | 命令行 | Shell | 1212 | 否 | 一个 Bash 脚本检查工具，可以用它运行网上下载的脚本，它会告诉你脚本做了哪些变动，得到你的批准后才会实际运行。 | 412 |
| youtube-dlc | [blackjack4494/youtube-dlc](https://github.com/blackjack4494/youtube-dlc) | 命令行 | Python | 1204 | 否 | 一个命令行工具，youtube-dl 的分叉，用来下载 Youtube 和其他视频网站的视频。分叉的主要原因是，youtube-dl 目前有点陷入停滞，很多 issue 没有... | 125 |
| GIXY | [dvershinin/gixy](https://github.com/dvershinin/gixy) | 命令行 | Python | 1200 | 否 | 一个开源的命令行工具，检查 NGINX 的配置文件是否有错误。 | 338 |
| WeRead Book Exporter | [WANGXIN-567/weread-book-exporter](https://github.com/WANGXIN-567/weread-book-exporter) | 命令行 | Python | 1175 | 否 | 微信读书全书无损导出工具，抓取微信读书 Web 端已购或会员书籍全文，一键导出为 PDF、EPUB 以及 Markdown 笔记。 | 418 |
| ipfs-deploy | [ipfs-shipyard/ipfs-deploy](https://github.com/ipfs-shipyard/ipfs-deploy) | 命令行 | JavaScript | 1169 | 否 | 将静态网站发布到 IPFS 的命令行工具。（已迁移至 ipfs-shipyard/ipfs-deploy） | 60 |
| vy | [vyapp/vy](https://github.com/vyapp/vy) | 命令行 | Python | 1149 | 否 | 一个命令行的极简风格的 IDE。（已归档） | 87 |
| vardbg | [CCExtractor/vardbg](https://github.com/CCExtractor/vardbg) | 命令行 | Python | 1108 | 否 | 一个 Python 脚本的调试工具，并可以生成脚本运行流程的可视化视频。 | 99 |
| pcp | [dennis-tra/pcp](https://github.com/dennis-tra/pcp) | 命令行 | Go | 1095 | 否 | 一个命令行的点对点文件传输软件，用法非常简单。一个命令上传文件，然后返回一个接收码，另一台电脑使用接收码接收文件。（已归档） | 147 |
| PyG2Plot | [hustcc/PyG2Plot](https://github.com/hustcc/PyG2Plot) | 命令行 | Python | 1072 | 否 | Python 的数据可视化图表生成工具，基于蚂蚁集团开源的 G2Plot 封装。 | 144 |
| Rslib | [web-infra-dev/rslib](https://github.com/web-infra-dev/rslib) | 命令行 | TypeScript | 1051 | 否 | 制作 JavaScript 软件包的工具，可以直接开发组件库和命令行工具。 | 330 |
| xeuledoc | [Malfrats/xeuledoc](https://github.com/Malfrats/xeuledoc) | 命令行 | Python | 1044 | 否 | 一个命令行工具，用于获取谷歌文档的各种元信息。 | 153 |
| make-look-scanned | [overflowy/make-look-scanned](https://github.com/overflowy/make-look-scanned) | 命令行 | Go | 1041 | 否 | 一个命令行工具，让 PDF 文件看起来像是通过纸张扫描生成的（上图）。 | 417 |
| lazyrsync | [westpoint-io/lazyrsync](https://github.com/westpoint-io/lazyrsync) | 命令行 | Rust | 1024 | 否 | 为文件同步工具 rsync 添加的终端界面。 | 406 |
| Temir | [webfansplz/temir](https://github.com/webfansplz/temir) | 命令行 | TypeScript | 987 | 否 | 使用 Vue.js 开发命令行工具的框架。（已归档） | 218 |
| oq | [plutov/oq](https://github.com/plutov/oq) | 命令行 | Go | 978 | 否 | 终端查看 OpenAPI 规格文件的工具。 | 366 |
| httpjail | [coder/httpjail](https://github.com/coder/httpjail) | 命令行 | Rust | 963 | 否 | 一个跨平台的命令行程序，可以限制本机的 HTTP/HTTPs 请求，只有开白名单，才能发出请求。 | 366 |
| script-httpd | [beefsack/webify](https://github.com/beefsack/webify) | 命令行 | Go | 960 | 否 | 这个程序可以将任何的命令行程序，变成网络服务。它提供一个网络接口，收到 HTTP 请求后，启动容器环境执行命令行程序，然后返回结果。（已迁移至 beefsack/webify） | 122 |
| lint-md | [lint-md/lint-md](https://github.com/lint-md/lint-md) | 命令行 | TypeScript | 957 | 否 | Markdown 的 lint 工具，检查编写格式是否规范。（已迁移至 lint-md/lint-md） | 36 |
| Certificate Ripper | [Hakky54/certificate-ripper](https://github.com/Hakky54/certificate-ripper) | 命令行 | Java | 953 | 否 | 一个命令行工具，用来获取网站的 HTTPS 证书。 | 225 |
| rdrview | [eafer/rdrview](https://github.com/eafer/rdrview) | 命令行 | C | 949 | 否 | 一个命令行工具，可以提取网页的内容部分，是 Firefox Reader View 功能的 C 语言实现。 | 130 |
| optimizt | [funbox/optimizt](https://github.com/funbox/optimizt) | 命令行 | JavaScript | 945 | 否 | 一个命令行图片压缩工具，支持压缩 PNG、JPEG、GIF 和 SVG 格式，并可以选择输出 WebP 格式。 | 129 |
| CopyTranslator | [elliottzheng/CopyTranslator](https://github.com/elliottzheng/CopyTranslator) | 命令行 | Python | 943 | 否 | PDF 文件即时翻译工具。只要选中 PDF 文件里面的文字，就自动调用谷歌翻译的 API，将其翻译成中文，粘贴出来就是中文。（已归档） | 43 |
| xcp | [tarka/xcp](https://github.com/tarka/xcp) | 命令行 | Rust | 939 | 否 | 使用 rust 重写的 cp 命令，针对多核、大内存、固态磁盘、nfs 挂载目录等情况进行了优化。 同一作者还有一个相关项目 Smartscp，用来替代同步命令 scp，但会... | 289 |
| 视频的自然语言搜索 | [haltakov/natural-language-youtube-search](https://github.com/haltakov/natural-language-youtube-search) | 命令行 | Jupyter Notebook | 931 | 否 | 这一个概念性的开源软件，它会下载 Youtube 视频，提取每一帧进行物体识别，然后支持用户使用英语搜索，比如搜索“fire truck”（消防车）就会跳出上面的画面。 | 147 |
| ripsecrets | [sirwart/ripsecrets](https://github.com/sirwart/ripsecrets) | 命令行 | Rust | 914 | 否 | 这个工具用于检查代码仓库，有没有泄漏密钥。它可以配置在 CI/CD 流程里面自动运行。 | 278 |
| jql | [cube2222/jql](https://github.com/cube2222/jql) | 命令行 | Go | 902 | 否 | 一个命令行的 JSON 数据查询工具，有更简单的查询语法。 | 95 |
| VideoSubtitleGenerator | [buxuku/VideoSubtitleGenerator](https://github.com/buxuku/VideoSubtitleGenerator) | 命令行 | JavaScript | 883 | 否 | 一个命令行工具，通过语音识别，批量为本地的视频文件生成字幕，并支持翻译。 | 299 |
| yoctocolors | [sindresorhus/yoctocolors](https://github.com/sindresorhus/yoctocolors) | 命令行 | JavaScript | 881 | 否 | 一个 JavaScript 的命令行颜色库，类似于 Chalk，优势是体积小、速度快。作者是著名的 Sindre Sorhus。 | 183 |
| LTUI | [tboox/ltui](https://github.com/tboox/ltui) | 命令行 | C | 878 | 否 | 一个跨平台的命令行 UI 库，使用 Lua 编写。 | 109 |
| kvass | [maxmunzel/kvass](https://github.com/maxmunzel/kvass) | 命令行 | Go | 875 | 否 | 一个轻便的键值对存储工具，将数据存在本机。可以命令行使用，也可以对外提供 HTTP 接口，分享网址给其他人。 | 224 |
| quicssh | [moul/quicssh](https://github.com/moul/quicssh) | 命令行 | Go | 869 | 否 | 这个工具将 SSH 的通信协议改成了 QUIC，重新包装了 SSH 的服务器和客户端。 | 142 |
| Easy Voice Toolkit | [Spr-Aachen/Easy-Voice-Toolkit](https://github.com/Spr-Aachen/Easy-Voice-Toolkit) | 命令行 | Python | 869 | 否 | 一个简易的语音工具箱，提供音频处理、语音识别、合成等音频工具，使用 Python 语言开发。 | 300 |
| asmrepl | [tenderlove/asmrepl](https://github.com/tenderlove/asmrepl) | 命令行 | Ruby | 867 | 否 | 这个工具提供汇编语言的命令行解释环境，可以输入一行汇编指令（比如 `mov rbx, 3`）查看结果。 | 195 |
| regexploit | [doyensec/regexploit](https://github.com/doyensec/regexploit) | 命令行 | Python | 852 | 否 | 某些正则表达式有性能漏洞，可能会引发 DDOS 攻击。这个工具可以找出有漏洞的正则表达式，参见教程。 | 156 |
| wol | [Trugamr/wol](https://github.com/Trugamr/wol) | 命令行 | Go | 830 | 否 | 一个命令行工具，可以通过命令行或 Web 界面，唤醒当前局域网里面某台正在休眠的计算机。 | 416 |
| Tartelet | [framna-dk/tartelet](https://github.com/framna-dk/tartelet) | 命令行 | Swift | 827 | 否 | 一个在本机运行 GitHub Actions 的工具，通过虚拟机来执行任务，只支持 macOS 系统，详见介绍文章。（已迁移至 framna-dk/tartelet） | 248 |
| cleanmac | [hkdobrev/cleanmac](https://github.com/hkdobrev/cleanmac) | 命令行 | Shell | 818 | 否 | 清理 macOS 系统的一个命令行脚本。（已归档） | 340 |
| git-hours | [kimmobrunfeldt/git-hours](https://github.com/kimmobrunfeldt/git-hours) | 命令行 | JavaScript | 817 | 否 | 一个 JS 写的命令行工具，可以估计开发某个代码库花费的大致时间。 | 244 |
| Entropy | [EwenQuim/entropy](https://github.com/EwenQuim/entropy) | 命令行 | Go | 816 | 否 | 一个命令行工具，可以扫描代码库，找出其中熵值高的行，通常代表该行写入了密码。 | 422 |
| Code-Review-LLM-Gitlab | [mimo-x/Code-Review-GPT-Gitlab](https://github.com/mimo-x/Code-Review-GPT-Gitlab) | 命令行 | Python | 816 | 否 | 使用大模型对 GitLab 项目进行 Code review 的工具。 | 341 |
| si78c | [loadzero/si78c](https://github.com/loadzero/si78c) | 命令行 | C | 798 | 否 | 早期电子游戏《太空侵略者》的命令行移植版，使用 C 语言编写。 | 90 |
| upiano | [eliasdorneles/upiano](https://github.com/eliasdorneles/upiano) | 命令行 | Python | 797 | 否 | 在命令行下模拟钢琴弹奏。 | 388 |
| Call-Me | [miroslavpejic85/call-me](https://github.com/miroslavpejic85/call-me) | 命令行 | JavaScript | 791 | 否 | 一个开源网站，在浏览器中实现一对一视频通话，有 Demo。 | 361 |
| Librian | [RimoChan/Librian](https://github.com/RimoChan/Librian) | 命令行 | Python | 789 | 否 | 根据准备好的背景图片和剧本，自动生成 Galgame 游戏图景的工具。 | 60 |
| MyKVM | [XxMinor/mykvm](https://github.com/XxMinor/mykvm) | 命令行 | Rust | 774 | 否 | 源跨平台软件 KVM，在同一局域网内，让 macOS、Windows、Linux 共享一套键盘、鼠标和剪贴板。 | 401 |
| yutu | [eat-pray-ai/yutu](https://github.com/eat-pray-ai/yutu) | 命令行 | Go | 767 | 否 | YouTube 的非官方 MCP 服务器，AI 智能体接入后，就能用自然语言操作 YouTube。 | 356 |
| Optique | [dahlia/optique](https://github.com/dahlia/optique) | 命令行 | TypeScript | 752 | 否 | 一个 JS 模块，验证命令行传入的参数是否正确，采用整体判断的方式，比较新颖，参见文档。 | 365 |
| Webpack to Vite | [originjs/webpack-to-vite](https://github.com/originjs/webpack-to-vite) | 命令行 | TypeScript | 745 | 否 | 这个工具可以将 Webpack 项目转为 Vite 项目。 | 175 |
| git-diff-view | [MrWangJustToDo/git-diff-view](https://github.com/MrWangJustToDo/git-diff-view) | 命令行 | TypeScript | 744 | 否 | 一个 React/Vue 组件，用来显示 git diff 的结果，类似于 GitHub 的样式。 | 293 |
| tmux-fzf-url | [wfxr/tmux-fzf-url](https://github.com/wfxr/tmux-fzf-url) | 命令行 | Shell | 742 | 否 | 一个 Tmux 插件，在命令行输入链接，可以自动在浏览器打开。 | 61 |
| Layout | [nadavrot/layout](https://github.com/nadavrot/layout) | 命令行 | Rust | 741 | 否 | 一个命令行工具，可以将 Graphviz 文件渲染生成 SVG 图片。 | 204 |
| .gitignore 文件的命令行生成工具 | [TejasQ/add-gitignore](https://github.com/TejasQ/add-gitignore) | 命令行 | JavaScript | 731 | 否 | .gitignore 文件设置了哪些文件可以不用进入 Git 版本管理。这个命令行工具可以根据项目类型，自动生成 .gitignore 文件。 | 5 |
| LeePanel | [gna1280072/LeePanel](https://github.com/gna1280072/LeePanel) | 命令行 | Rust | 693 | 否 | 安装在本地计算机的远程服务器管理面板，所有操作都由 SSH 操作完成，不需要在服务器安装任何东西。 | 408 |
| Redis Pro | [cmushroom/redis-pro](https://github.com/cmushroom/redis-pro) | 命令行 | Swift | 680 | 否 | 一个用 SwiftUI 写的 Redis 轻量级客户端管理工具。 | 163 |
| wallace-cli | [projectwallace/wallace-cli](https://github.com/projectwallace/wallace-cli) | 命令行 | TypeScript | 648 | 否 | 一个 CSS 样式表的命令行分析工具，显示有多少条规则、选择器，压缩前后的文件大小等等。（已迁移至 projectwallace/wallace-cli） | 74 |
| pixtuoid | [pixtuoid/pixtuoid](https://github.com/pixtuoid/pixtuoid) | 命令行 | Rust | 629 | 否 | 一个很有创意的工具，用像素小人代表 AI Agent，在终端动画中显示工作进展。（已迁移至 pixtuoid/pixtuoid） | 399 |
| spider-admin-pro | [mouday/spider-admin-pro](https://github.com/mouday/spider-admin-pro) | 命令行 | Python | 615 | 否 | 爬虫工具 Scrapy 的一个管理面板。 | 235 |
| juicesync | [juicedata/juicesync](https://github.com/juicedata/juicesync) | 命令行 | Go | 596 | 否 | 各种云服务之间转移文件的命令行工具。（已归档） | 39 |
| Unsilence | [lagmoellertim/unsilence](https://github.com/lagmoellertim/unsilence) | 命令行 | Python | 594 | 否 | 一个命令行工具，自动删除视频里面的无声片段，比较适合处理演讲、讲座视频。 | 244 |
| YouTube Playlist Processor | [Ebrizzzz/Youtube-playlist-to-formatted-text](https://github.com/Ebrizzzz/Youtube-playlist-to-formatted-text) | 命令行 | Python | 592 | 否 | 这个工具用 AI 将 Youtube 播放列表转成一本电子书，参考这篇介绍文章。 | 347 |
| OpenClip | [linzzzzzz/openclip](https://github.com/linzzzzzz/openclip) | 命令行 | Python | 588 | 否 | 开源的 Web 服务，通过 AI 自动从 Bilibili/YouTube 下载视频，提取其中精彩时刻。 | 395 |
| ngtop | [facundoolano/ngtop](https://github.com/facundoolano/ngtop) | 命令行 | Go | 583 | 否 | 一个命令行工具，用来查询 nginx 日志。 | 325 |
| CJK 字体识别 | [JeffersonQin/YuzuMarker.FontDetection](https://github.com/JeffersonQin/YuzuMarker.FontDetection) | 命令行 | Python | 581 | 否 | 上传一张东亚文字的图片，这个开源工具可以识别这些文字用了什么字体。 | 253 |
| sisi | [frost-beta/sisi](https://github.com/frost-beta/sisi) | 命令行 | TypeScript | 580 | 否 | 命令行的图像语义搜索工具，让你用自然语言搜索本地图像。 | 318 |
| 1History | [localfirstapp/1History](https://github.com/localfirstapp/1History) | 命令行 | JavaScript | 559 | 否 | 一个跨平台的命令行工具，能够同时备份本机不同浏览器的浏览记录，放进一个 SQLite 数据库，支持导出和可视化。（已迁移至 localfirstapp/1History） | 194 |
| Krep | [davidesantangelo/krep](https://github.com/davidesantangelo/krep) | 命令行 | C | 535 | 否 | 一个 grep 命令的替代品，用来在文本文件搜索指定字符串，据说比 grep 速度快50倍。 | 412 |
| Rot | [candiddev/rot](https://github.com/candiddev/rot) | 命令行 | 未知 | 513 | 否 | 一个命令行工具，用来对密码进行加密/解密，这样就可以把密码保存在公开的代码库了。 | 293 |
| subaligner | [baxtree/subaligner](https://github.com/baxtree/subaligner) | 命令行 | Python | 511 | 否 | 一个开源工具，通过机器学习，自动为字幕文件生成时间轴。 | 145 |
| mcpstore | [ip2a/mcpstore](https://github.com/ip2a/mcpstore) | 命令行 | Rust | 509 | 否 | 一个 MCP 服务的管理工具，接入各种 MCP 服务器，自带 Web 管理面板。（已迁移至 ip2a/mcpstore） | 367 |
| Amprobe | [amuluze/beacon](https://github.com/amuluze/beacon) | 命令行 | Go | 507 | 否 | 一个 Go + Vue3 开发的轻量级主机及容器监控工具。（已迁移至 amuluze/beacon） | 297 |
| StarGuard | [m-ahmed-elbeskeri/Starguard](https://github.com/m-ahmed-elbeskeri/Starguard) | 命令行 | Python | 502 | 否 | 这个 Python 工具检查某个 GitHub 仓库的星星有多少是假的。 | 399 |
| ydcv | [felixonmars/ydcv](https://github.com/felixonmars/ydcv) | 命令行 | Python | 500 | 否 | 有道辞典的命令行版本。（已归档） | 35 |
| peepDB | [evangelosmeklis/peepdb](https://github.com/evangelosmeklis/peepdb) | 命令行 | Python | 489 | 否 | 一个命令行工具，连接各种主流的关系型数据库，查看表内容。（已迁移至 evangelosmeklis/peepdb） | 332 |
| Infat | [philocalyst/infat](https://github.com/philocalyst/infat) | 命令行 | Rust | 481 | 否 | 一个命令行工具，在 Mac 电脑上设置不同后缀名文件的默认打开方法。 | 413 |
| Offine-Text-Translate | [jianchang512/ott](https://github.com/jianchang512/ott) | 命令行 | Python | 477 | 否 | 本地离线翻译的 API 工具，不联网就可以翻译多种语言，基于 LibreTranslate 的封装，支持 Mac/Linux/Win。（已归档） | 289 |
| Scifi Terminals | [ldodds/scifi-terminals](https://github.com/ldodds/scifi-terminals) | 命令行 | Shell | 471 | 否 | 这是 VHS 工具的脚本仓库，用它创建 GIF 动画图片，可以模拟科幻电影的命令行操作效果，参见教程。 | 240 |
| Google Backup | [WeeJeWel/node-google-backup](https://github.com/WeeJeWel/node-google-backup) | 命令行 | JavaScript | 469 | 否 | 开源命令行工具，用来备份谷歌邮件、通讯录和日历。 | 326 |
| facad | [yellow-footed-honeyguide/facad](https://github.com/yellow-footed-honeyguide/facad) | 命令行 | C | 468 | 否 | 一个查看目录的命令行工具，类似`ls`命令，但会显示彩色图标。 | 333 |
| lcl.host | [anchordotdev/cli](https://github.com/anchordotdev/cli) | 命令行 | Go | 457 | 否 | 一个为本地开发环境 localhost 提供 https 证书的工具。 | 326 |
| zwfp | [vedhavyas/zwfp](https://github.com/vedhavyas/zwfp) | 命令行 | Go | 454 | 否 | 一个利用零宽度字符，在 TXT 文本文件里面插入加密文本的工具，别人根本不会察觉有加密内容。 | 223 |
| APTUI | [mexirica/aptui](https://github.com/mexirica/aptui) | 命令行 | Go | 452 | 否 | 一个 Linux 的终端应用，用于充当 Debian/Ubuntu 安装管理器，管理 APT 软件包。 | 389 |
| Matrix Rain | [nojvek/matrix-rain](https://github.com/nojvek/matrix-rain) | 命令行 | JavaScript | 444 | 否 | 一个 JS 库，可以在命令行环境展示电影《黑客帝国》的绿色字符雨效果，还可以调整各种参数。 | 184 |
| SpineDigest | [oomol-lab/wiki-graph](https://github.com/oomol-lab/wiki-graph) | 命令行 | TypeScript | 438 | 否 | 一个命令行工具，将较长的电子书通过 AI 变成较短的电子书。（已迁移至 oomol-lab/wiki-graph） | 395 |
| mdr | [MichaelMure/mdr](https://github.com/MichaelMure/mdr) | 命令行 | Go | 437 | 否 | 一个命令行的 Markdown 文件阅读器。 | 88 |
| IPS | [sjzar/ips](https://github.com/sjzar/ips) | 命令行 | Go | 433 | 否 | 一个命令行工具， 查询和处理 IP 地理位置数据库。 | 278 |
| EVA | [usepr/eva](https://github.com/usepr/eva) | 命令行 | Python | 431 | 否 | 一个极简的 AI 编程智能体，仅需单个 Python 脚本，定位为低配版 Claude Code，可以参考它的实现。 | 393 |
| dfdu | [jordond/dfdu](https://github.com/jordond/dfdu) | 命令行 | Rust | 418 | 否 | 一个终端应用，可视化展示磁盘占用情况。 | 423 |
| NixVis | [BeyondXinXin/nixvis](https://github.com/BeyondXinXin/nixvis) | 命令行 | Go | 417 | 否 | 开源的轻量级 Nginx 日志分析工具，自带 Web UI，使用 Go 语言开发。 | 344 |
| blogger-cli | [hemanta212/blogger-cli](https://github.com/hemanta212/blogger-cli) | 命令行 | Python | 411 | 否 | 命令行工具，可以将 jupyter notebook、markdown 文件转成静态网站。 | 71 |
| Locus | [sao-coding/locus](https://github.com/sao-coding/locus) | 命令行 | Rust | 408 | 否 | 开源的 Windows 数据库客户端，单个 exe，不用安装，支持 MySQL/MariaDB、PostgreSQL、SQLite、Redis、Oracle。最大特点是 Ru... | 421 |
| Claude Code Status Bar Monitor | [leeguooooo/claude-code-usage-bar](https://github.com/leeguooooo/claude-code-usage-bar) | 命令行 | Python | 399 | 否 | Claude Code 的插件，实时显示使用量和重置时间等信息。 | 362 |
| pystitcher | [captn3m0/pystitcher](https://github.com/captn3m0/pystitcher) | 命令行 | Python | 395 | 否 | 一个命令行工具，可以很方便地合并 PDF 文件，自动生成书签。 | 194 |
| ai-commit | [guanguans/ai-commit](https://github.com/guanguans/ai-commit) | 命令行 | PHP | 389 | 否 | 一个开源的命令行工具，使用 AI 生成代码的 Git 提交信息。 | 322 |
| 视频 PPT 提取器 | [wudududu/extract-video-ppt](https://github.com/wudududu/extract-video-ppt) | 命令行 | Python | 389 | 否 | 某些教学视频都在讲解 PPT 文案，或者需要导出 PPT 供以后学习，这个工具可以从视频里面提取 PPT，保存为 PDF 文件。 | 201 |
| gecit | [boratanrikulu/gecit](https://github.com/boratanrikulu/gecit) | 命令行 | Go | 387 | 否 | 一个安装在本地计算机、伪装网络请求目的地的命令行工具，也就是变造数据包的 SNI（域名）字段。 | 396 |
| cloud_dns_exporter | [opsre/cloud_dns_exporter](https://github.com/opsre/cloud_dns_exporter) | 命令行 | Go | 372 | 否 | 这个开源工具从 DNS 提供商，自动获取域名的解析列表，用来检查所有域名（含二级域名）的证书是否过期，目前支持腾讯云、阿里云和 Godaddy。（已迁移至 opsre/cloud_dns_exporter） | 316 |
| daylight | [jbreckmckye/daylight](https://github.com/jbreckmckye/daylight) | 命令行 | Go | 371 | 否 | 命令行查询日出日落时间，可以指定地点和日期。 | 342 |
| Coro Code | [Blushyes/coro-code](https://github.com/Blushyes/coro-code) | 命令行 | Rust | 370 | 否 | 基于终端的 AI 编码代理，Claude Code 的开源替代品。 | 362 |
| infinite | [fzdwx/infinite](https://github.com/fzdwx/infinite) | 命令行 | Go | 369 | 否 | Go 语言的交互式命令行组件库，提供 progress、group、mulit select、input text、confirm 等常用组件。 | 218 |
| p2 | [DO-SAY-GO/chai](https://github.com/DO-SAY-GO/chai) | 命令行 | JavaScript | 364 | 否 | 一个极简的 PDF 文件转 PNG 图片的开源服务器，我觉得挺好用，查看 Demo。（已迁移至 DO-SAY-GO/chai） | 87 |
| DNS Benchmark Tool | [net-benchmark/dns-benchmark-tool](https://github.com/net-benchmark/dns-benchmark-tool) | 命令行 | Python | 363 | 否 | 测试 DNS 服务器的命令行工具，可以测试本地到 DNS 服务器的延迟，以及 DNS 解析获取域名的 IP 地址的耗时。（已归档；已迁移至 net-benchmark/dns-benchmark-tool） | 375 |
| g | [equationzhao/g](https://github.com/equationzhao/g) | 命令行 | Go | 357 | 否 | Go 语言写的 ls 命令替代品，跨平台。 | 271 |
| Codex Mate | [SakuraByteCore/codexmate](https://github.com/SakuraByteCore/codexmate) | 命令行 | JavaScript | 354 | 否 | 一站式本地 AI 编程智能体管理面板。统一管理 Codex、Claude Code、Gemini CLI、CodeBuddy、OpenClaw。 | 398 |
| ai-disk-cleaner | [vudsen/ai-disk-cleaner](https://github.com/vudsen/ai-disk-cleaner) | 命令行 | Go | 351 | 否 | 开源的 Windows 磁盘清理工具，用 AI 分析垃圾文件。 | 406 |
| puml-for-markdown | [danielyaa5/puml-for-markdown](https://github.com/danielyaa5/puml-for-markdown) | 命令行 | JavaScript | 344 | 否 | 这个命令行工具可以将 Markdown 文档里面的 PUML 脚本，转为图片文件，再把图片链接插回 Markdown 文档。 | 203 |
| Clash Kit | [wangrongding/clash-kit](https://github.com/wangrongding/clash-kit) | 命令行 | JavaScript | 330 | 否 | 一个基于 Node.js 的 Clash 命令行管理工具。 | 381 |
| gtrash | [umlx5h/gtrash](https://github.com/umlx5h/gtrash) | 命令行 | Go | 327 | 否 | Linux 和 Mac 系统的被删除文件的垃圾桶，可以在终端里面还原文件，参见介绍文章。 | 338 |
| Breathe CLI | [marekkowalczyk/breathe-cli](https://github.com/marekkowalczyk/breathe-cli) | 命令行 | Python | 326 | 否 | Mac 系统的命令行程序，显示一个进度条，让你跟着慢速呼吸，大概每分钟6次，从而改善心脏功能。 | 399 |
| snake-go | [tristangoossens/snake-go](https://github.com/tristangoossens/snake-go) | 命令行 | Go | 326 | 否 | Go 语言写的命令行贪吃蛇游戏。 | 84 |
| Rmt.rs | [AmineZouitine/rmt.rs](https://github.com/AmineZouitine/rmt.rs) | 命令行 | Rust | 321 | 否 | 一个命令行程序，可以用作`rm`命令的替代，用来删除文件。特点是有回收箱，删掉的文件可以恢复。 | 236 |
| dcp | [tom-james-watson/dat-cp](https://github.com/tom-james-watson/dat-cp) | 命令行 | JavaScript | 317 | 否 | 一个在主机间分享文件的命令行工具，使用 Dat 协议，进行点对点拷贝。（已归档） | 83 |
| DNS Pick | [palemoky/dnspick](https://github.com/palemoky/dnspick) | 命令行 | Go | 312 | 否 | 一个命令行的 DNS 优选工具，结合平均延迟与解析成功率，选出兼顾速度与稳定性的最优 DNS 服务器。 | 401 |
| gum | [gauseen/gum](https://github.com/gauseen/gum) | 命令行 | JavaScript | 311 | 否 | 一个命令行的 Git 用户管理器，适合需要不同身份，向不同仓库提交代码的情况。 | 165 |
| diskusage | [chenquan/diskusage](https://github.com/chenquan/diskusage) | 命令行 | Go | 309 | 否 | 一个显示磁盘占用情况的命令行工具。虽然 Linux 已经有了 ncdu，但是这个工具是用 Go 写的，可以跨平台（Linux、Mac & Windows）。 | 219 |
| packetd | [packetd/packetd](https://github.com/packetd/packetd) | 命令行 | Go | 308 | 否 | 查看网络数据包的命令行工具，支持解析多种网络协议，可以查看数据包来回的完整对话。 | 360 |
| Input 0 | [10xChengTu/input0](https://github.com/10xChengTu/input0) | 命令行 | Rust | 305 | 否 | 免费开源的 macOS 语音输入工具，本地运行，支持大模型识别语音文本，并进行文本润色。 | 393 |
| Mini-Kode | [minmaxflow/mini-kode](https://github.com/minmaxflow/mini-kode) | 命令行 | TypeScript | 304 | 否 | 一个用于教学的 AI 编程助手，旨在帮助你理解这类工具是如何开发出来的。 | 372 |
| vagrant-kubernetes-cluster | [v5tech/vagrant-kubernetes-cluster](https://github.com/v5tech/vagrant-kubernetes-cluster) | 命令行 | Shell | 297 | 否 | 一键安装 Kubernetes 集群的脚本，符合国情，包含 MetricsServer 、Kuboard 、Kubernetes Dashboard 等组件。（已迁移至 v5tech/vagrant-kubernetes-cluster） | 180 |
| tiny-sass-compiler | [wizardpisces/tiny-sass-compiler](https://github.com/wizardpisces/tiny-sass-compiler) | 命令行 | TypeScript | 288 | 否 | 一个网友自己写的 SASS 编译器，将 SASS 代码编译为 CSS，没有第三方依赖，基本上所有功能都支持，可以用来学习怎么写编译器。 | 183 |
| dLine | [jazz-it/dline](https://github.com/jazz-it/dline) | 命令行 | Shell | 285 | 否 | 命令行的日程管理工具。 | 371 |
| dtrx | [dtrx-py/dtrx](https://github.com/dtrx-py/dtrx) | 命令行 | Python | 283 | 否 | 一个基于 Python 的命令行工具，可以解开大部分压缩格式。相当于只装一个工具，就能解开各种压缩包。 | 269 |
| rss2newsletter | [ElliotKillick/rss2newsletter](https://github.com/ElliotKillick/rss2newsletter) | 命令行 | Python | 281 | 否 | 将 RSS 转换成邮件发送，用于自建邮件列表。 | 308 |
| Segment Anything web UI | [Kingfish404/segment-anything-webui](https://github.com/Kingfish404/segment-anything-webui) | 命令行 | TypeScript | 274 | 否 | Segment Anything 模型的前端交互 UI，包括了最基本的点击，画框和自动分割等功能，还引入了 CLIP 实现语义选择分割。 | 294 |
| ctty | [zsuroy/ctty](https://github.com/zsuroy/ctty) | 命令行 | Go | 274 | 否 | 一个开源的终端应用，在终端图形界面中，管理 SSH、串口、Telnet 等连接。 | 412 |
| Chrome DevTools CLI | [aeroxy/chrome-devtools-cli](https://github.com/aeroxy/chrome-devtools-cli) | 命令行 | Rust | 266 | 否 | 一个 Rust 命令行工具，通过 DevTools 协议连接到系列里的 Chrome 浏览器，进行网页操作，默认自动连接，可供 AI Agent 调用。 | 395 |
| scoper | [RameshAditya/scoper](https://github.com/RameshAditya/scoper) | 命令行 | Python | 266 | 否 | 一个开源工具，可以搜索 Youtube 视频的字幕，返回关键词在视频里面出现的时间。 | 78 |
| Vue TUI | [Simon-He95/vue-tui](https://github.com/Simon-He95/vue-tui) | 命令行 | TypeScript | 265 | 否 | 基于 Vue 的终端组件库，可以用来开发 agent。 | 398 |
| 汉字卡片 | [d33tah/strokes](https://github.com/d33tah/strokes) | 命令行 | Python | 262 | 否 | 一个波兰程序员为了学中文，制作了一个工具：输入常用汉字，自动生成学习卡片。 | 15 |
| douban-cli | [Marvae/douban-cli](https://github.com/Marvae/douban-cli) | 命令行 | TypeScript | 257 | 否 | 豆瓣的非官方命令行客户端，可以用来获取电影、剧集、图书的数据。 | 416 |
| album-assetizer | [SeanWong17/album-assetizer](https://github.com/SeanWong17/album-assetizer) | 命令行 | Python | 254 | 否 | 命令行工具，扫描个人相册，通过 AI 为每张图片生成结构化描述，结果保存在本地 SQLite，可导出 JSONL / CSV。 | 399 |
| Vexor | [scarletkc/vexor](https://github.com/scarletkc/vexor) | 命令行 | Python | 251 | 否 | 一个 Python 工具，对当前目录的文件进行向量嵌入，用来语义搜索。 | 379 |
| dn | [tomlockwood/dn](https://github.com/tomlockwood/dn) | 命令行 | 未知 | 250 | 否 | 一个非常简单的命令行笔记脚本，可以写入/读取笔记。所有代码就是十几行 Bash 命令。 | 84 |
| AICheck | [MatrixA/aicheck](https://github.com/MatrixA/aicheck) | 命令行 | Rust | 248 | 否 | 一个 Rust 语言编写的命令行工具，离线检测图片、视频、音频和文档是否由 AI 生成。 | 389 |
| StaticShield | [wangshengithub/staticshield](https://github.com/wangshengithub/staticshield) | 命令行 | JavaScript | 247 | 否 | 为网页加上密码保护的 JS 库，加密后只有输入密码才能访问。 | 406 |
| PipeGate | [janbjorge/pipegate](https://github.com/janbjorge/pipegate) | 命令行 | Python | 243 | 否 | 一个将内网服务映射到外网的隧道工具，特点是比较简单，就是几个 Python 脚本，并且可以设置 UUID 客户端认证。 | 388 |
| oak-keyring | [OpenKeyring/oak-keyring](https://github.com/OpenKeyring/oak-keyring) | 命令行 | Rust | 239 | 否 | 基于终端的开源密码管理器，所有密码都保存在本地。 | 400 |
| filter-repo-rs | [Cactusinhand/filter-repo-rs](https://github.com/Cactusinhand/filter-repo-rs) | 命令行 | Rust | 238 | 否 | 一个 Rust 语言写的工具，用来改写 Git 仓库历史，比如不小心提交了敏感信息，可以用它来修改提交历史。 | 371 |
| db-back-tool | [iKeepLearn/db-back-tool](https://github.com/iKeepLearn/db-back-tool) | 命令行 | Rust | 229 | 否 | 网友自己写的 PostgreSQL/MySQL 数据库的备份工具，可以自动备份、加密、压缩数据库，并将备份文件上传至腾讯云 COS 或阿里云 OSS。 | 367 |
| GoRead | [Ray-D-Song/goread](https://github.com/Ray-D-Song/goread) | 命令行 | Go | 227 | 否 | 一个用 Go 语言编写的终端里面的 EPUB 阅读器。 | 343 |
| MDcat | [calganaygun/MDcat](https://github.com/calganaygun/MDcat) | 命令行 | Go | 218 | 否 | GitHub 有一个官方接口，将 Markdown 源码转为 HTML 代码。这个项目是一个简单的演示，使用 Python 代码去调用这个接口，完成 Markdown 的代码转换。 | 177 |
| html-to-video | [wx4766/html-to-video](https://github.com/wx4766/html-to-video) | 命令行 | JavaScript | 218 | 否 | 一个把 HTML 网页动画逐帧渲染成 MP4 视频的命令行工具。 | 416 |
| TeleMonitor | [bboysoulcn/telemonitor](https://github.com/bboysoulcn/telemonitor) | 命令行 | Python | 217 | 否 | Python 写的系统监控工具，监控 CPU、内存和磁盘的使用情况，并通过 Telegram 发送警告。 | 297 |
| Quickbuild | [codecat/qb](https://github.com/codecat/qb) | 命令行 | Go | 217 | 否 | C/C++ 项目的构建工具，类似于 GCC，号称是零配置，直接运行就能构建出项目。 | 211 |
| text-to-video | [leoython/text-to-video](https://github.com/leoython/text-to-video) | 命令行 | Go | 217 | 否 | 这个小工具可以把文章转成视频，文字显示在黑底的图片，同时自动生成语音，详细可以作者的介绍文章。 | 148 |
| asciinema | [gvcgo/asciinema](https://github.com/gvcgo/asciinema) | 命令行 | Go | 215 | 否 | 终端录屏工具 asciinema 的跨平台版本，使用 Go 语言编写。 | 308 |
| epub-tts | [rafael1mc/epub-tts](https://github.com/rafael1mc/epub-tts) | 命令行 | Go | 215 | 否 | 这个开源工具将 epub 文件转成音频文件，也就是电子书转成有声书。 | 392 |
| dns-detector | [sun0day/dns-detector](https://github.com/sun0day/dns-detector) | 命令行 | JavaScript | 212 | 否 | 一个基于 Node.js 的命令行工具，从 DNS 服务器获取某个网站的所有 IP 地址，逐一进行延迟测试。 | 240 |
| vtui-npm | [webfansplz/vtui-npm](https://github.com/webfansplz/vtui-npm) | 命令行 | TypeScript | 205 | 否 | 一个命令行工具，可以互动式搜索和安装各种 JS 的 npm 模块。 | 230 |
| weekly-git-summary | [yinzhenyu-su/weekly-git-summary](https://github.com/yinzhenyu-su/weekly-git-summary) | 命令行 | TypeScript | 203 | 否 | 一个命令行工具，根据 Git 提交记录生成周报。 | 359 |
| Agentic Metric | [MrQianjinsi/agentic-metric](https://github.com/MrQianjinsi/agentic-metric) | 命令行 | Python | 201 | 否 | 一个 Python 命令行工具，监控本地各种 coding agent（比如 Claude Code、Codex、OpenCode）的使用量。 | 388 |
| miniCC | [TokenRollAI/minicc](https://github.com/TokenRollAI/minicc) | 命令行 | Python | 198 | 否 | 网友开发的 AI 编程工具 Claude Code 替代品，主要用于学习目的。 | 379 |
| GCOP | [Undertone0809/gcop](https://github.com/Undertone0809/gcop) | 命令行 | Python | 197 | 否 | 基于 AI 的 Git 提交消息生成和工作流程优化工具。 | 331 |
| lazyhub | [ryo-ma/lazyhub](https://github.com/ryo-ma/lazyhub) | 命令行 | Go | 196 | 否 | 命令行的 GitHub 客户端，有图形 UI 界面。 | 120 |
| TabRetake | [gnawbit/tabretake](https://github.com/gnawbit/tabretake) | 命令行 | JavaScript | 194 | 否 | 根据设置，自动操作网页、录制演示视频的工具。 | 421 |
| gacp | [vivaxy/gacp](https://github.com/vivaxy/gacp) | 命令行 | TypeScript | 194 | 否 | 定制 Git 的提交信息的命令行工具，支持 Emoji。 | 56 |
| qrypt | [yinzhenyu-su/qrypt](https://github.com/yinzhenyu-su/qrypt) | 命令行 | Go | 194 | 否 | 将网盘挂载成本地文件夹，跨平台的命令行工具，支持挂载国内主要网盘。 | 415 |
| CLI Co-Pilot | [AntonOsika/CLI-Co-Pilot](https://github.com/AntonOsika/CLI-Co-Pilot) | 命令行 | Python | 190 | 否 | Bash 命令自动生成。你在命令行描述想要的操作，它通过 OpenAI 返回对应的命令并执行。类似软件还有 AI Shell。 | 250 |
| ImageKit | [hzbd/imagekit](https://github.com/hzbd/imagekit) | 命令行 | Rust | 183 | 否 | 批量图片处理的命令行工具，使用 Rust 语言编写。 | 359 |
| NBAsh | [rogerzhu/NBAsh](https://github.com/rogerzhu/NBAsh) | 命令行 | Python | 183 | 否 | 命令行的 NBA 直播查看工具，包括比分和球员统计。 | 88 |
| py2dist | [xxnuo/py2dist](https://github.com/xxnuo/py2dist) | 命令行 | Python | 182 | 否 | 这个工具可以将 Python 脚本编译成二进制模块，方便隐藏源码。 | 380 |
| autosetup | [shubhampathak/autosetup](https://github.com/shubhampathak/autosetup) | 命令行 | Shell | 181 | 否 | 一个 Bash 脚本，可以在 Debian 系的发行版上，让用户通过图形界面，一次性选择所要安装的应用程序，主要用于新系统的装机。 | 68 |
| Readme.skill | [study8677/Readme.skill](https://github.com/study8677/Readme.skill) | 命令行 | Python | 179 | 否 | 一个 Skill 文件，统计你在 Claude Code 或 Codex 里面的活动，参考统计报告。 | 395 |
| handmux | [handmux/handmux](https://github.com/handmux/handmux) | 命令行 | TypeScript | 172 | 否 | 一个命令行工具，把电脑上正跑着的 tmux 会话原样搬进手机浏览器，适合在手机浏览器上操作电脑的 Claude Code / Codex。 | 403 |
| Electro | [pTinosq/Electro](https://github.com/pTinosq/Electro) | 命令行 | TypeScript | 170 | 否 | 一个命令行的图片浏览器，Rust 语言写的，速度快。（已归档） | 339 |
| sslx | [glincker/sslx](https://github.com/glincker/sslx) | 命令行 | Rust | 165 | 否 | 一个检测、查看 HTTPS 证书信息的命令行工具。 | 416 |
| ZenOps | [opsre/ZenOps](https://github.com/opsre/ZenOps) | 命令行 | Go | 165 | 否 | 一个命令行工具，在本地终端里查询阿里云/腾讯云等云平台的运行数据，并提供钉钉、飞书、企微机器人，进行自然语言查询。 | 380 |
| halfsize | [YKLovePython/halfsize](https://github.com/YKLovePython/halfsize) | 命令行 | HTML | 164 | 否 | 开源的命令行工具，将视频文件压缩到指定大小。 | 418 |
| stock-tui | [Folgerjun/stock-tui](https://github.com/Folgerjun/stock-tui) | 命令行 | Python | 162 | 否 | 终端查看 A 股 K 线图、市盈率、成交量的小工具。 | 410 |
| smctl | [leaperone/smctl](https://github.com/leaperone/smctl) | 命令行 | Swift | 162 | 否 | 开源的 Mac 命令行工具，用于硬件控制，可以控制 Mac 没有开放的风扇曲线、电池充电限制、温度/功耗遥测。 | 400 |
| hacker-feeds-cli | [Mayandev/hacker-feeds-cli](https://github.com/Mayandev/hacker-feeds-cli) | 命令行 | JavaScript | 161 | 否 | 一个命令行工具，可以查看 Hacker News、 Reddit、V2EX、GitHub Trending 等资讯网站。 | 162 |
| 电子元件分类器 | [Vanguard-s/Electronic-Component-Sorter](https://github.com/Vanguard-s/Electronic-Component-Sorter) | 命令行 | Python | 160 | 否 | 一个本机的 AI 工具，用摄像头识别电子元件。 | 323 |
| Noda | [woodti/noda](https://github.com/woodti/noda) | 命令行 | Swift | 155 | 否 | macOS 原生应用，无限白板，用于绘制架构图，可以切换 Excalidraw 风格和 Draw.io 风格，安装包仅 3.4 MB。 | 423 |
| hat-syslog | [hat-open/hat-syslog](https://github.com/hat-open/hat-syslog) | 命令行 | Python | 152 | 否 | Linux 系统日志 Syslog 的图形操作工具。 | 262 |
| podpull | [xiaoleiy/podpull](https://github.com/xiaoleiy/podpull) | 命令行 | Python | 152 | 否 | 一个命令行工具，下载播客的音频文件。 | 402 |
| tunnix | [aeroxy/tunnix](https://github.com/aeroxy/tunnix) | 命令行 | Rust | 149 | 否 | 加密的 SOCKS5/HTTP 隧道，需要安装服务器端和本地命令行客户端。 | 395 |
| Hindsight | [chaosprint/hindsight](https://github.com/chaosprint/hindsight) | 命令行 | Rust | 148 | 否 | 一个命令行工具，扫描本地的 git 仓库，生成 GitHub 风格的个人提交热力图。 | 398 |
| Treex | [shiquda/treex](https://github.com/shiquda/treex) | 命令行 | Go | 148 | 否 | 开源的命令行工具，用来输出目录的树状结构，有多种输出格式和过滤选项。 | 345 |
| LiteSnap | [HuibingLin/LiteSnap](https://github.com/HuibingLin/LiteSnap) | 命令行 | Rust | 146 | 否 | 开源的 Windows 截图工具。 | 407 |
| llm-commit | [GNtousakis/llm-commit](https://github.com/GNtousakis/llm-commit) | 命令行 | Python | 143 | 否 | 使用大模型生成 Git 仓库的提交信息，用法简单，基于 Python 工具 llm。 | 339 |
| Fishword | [Chenggou1/fishword](https://github.com/Chenggou1/fishword) | 命令行 | TypeScript | 142 | 否 | 编程代理 Pi 的插件，等待 AI 生成代码时出现一个背单词的窗口。 | 401 |
| ssh-at | [baerwang/ssh-at](https://github.com/baerwang/ssh-at) | 命令行 | Rust | 135 | 否 | `~/.ssh/config` 的图形化管理工具。 | 401 |
| gh gfm-preview | [thiagokokada/gh-gfm-preview](https://github.com/thiagokokada/gh-gfm-preview) | 命令行 | Go | 135 | 否 | 一个 Go 语言程序，用来新建一个服务，查看 Markdown 渲染结果。 | 412 |
| Jta | [ckanner/jta](https://github.com/ckanner/jta) | 命令行 | Go | 133 | 否 | 开源命令行工具，使用 AI 模型，翻译 JSON 文件，主要用于语言包的翻译，支持27种语言，功能较多。（已迁移至 ckanner/jta） | 372 |
| AIDocGenius | [jiangmuran/AIDocGenius](https://github.com/jiangmuran/AIDocGenius) | 命令行 | Python | 133 | 否 | 一个 Python 脚本，集成了 AI 文档摘要、翻译、分析和格式转换。 | 351 |
| eureka | [mimoo/eureka](https://github.com/mimoo/eureka) | 命令行 | Go | 133 | 否 | 一个对文件进行加密的命令行工具。 | 107 |
| go-v2ex | [seth-shi/go-v2ex](https://github.com/seth-shi/go-v2ex) | 命令行 | Go | 129 | 否 | 基于 Go 语言的命令行版 V2EX 客户端。 | 351 |
| EasyTranslator | [artwalker/EasyTranslator](https://github.com/artwalker/EasyTranslator) | 命令行 | Python | 128 | 否 | 一个命令行的文件翻译工具，可以翻译.txt、.pdf、.docx、.md、.mobi、.epub 文件，需要 OpenAI key。 | 283 |
| gacm | [kinfuy/gacm](https://github.com/kinfuy/gacm) | 命令行 | TypeScript | 126 | 否 | 一个极简的 Git 帐号管理工具，可以用它方便地切换和管理 Git 用户。（已迁移至 kinfuy/gacm） | 214 |
| qjp | [plainas/qjp](https://github.com/plainas/qjp) | 命令行 | Go | 125 | 否 | 一个命令行的 JSON 互动查询器，打开 JSON 文件，它会显示所有一级项目，你可以选择要某一项，进行树状展开。 | 396 |
| siltop | [CLoaKY233/siltop](https://github.com/CLoaKY233/siltop) | 命令行 | Rust | 118 | 否 | 一个 macOS 命令行工具，在终端显示各种实时的系统信息：CPU、GPU、内存、电力、温度、存储、网络等。 | 416 |
| chore-cli | [iwfan/chore-cli](https://github.com/iwfan/chore-cli) | 命令行 | TypeScript | 113 | 否 | 一个 TypeScript 项目的脚手架工具。 | 156 |
| mokia | [varHarrie/mokia](https://github.com/varHarrie/mokia) | 命令行 | TypeScript | 111 | 否 | 一个 mock 网络服务的 JS 工具库。 | 55 |
| xterm-player | [JavaCS3/xterm-player](https://github.com/JavaCS3/xterm-player) | 命令行 | TypeScript | 110 | 否 | 一个基于 Web 的命令行终端录制回放工具，解决了分享命令操作时，无法拷贝文字以及视频体积较大的问题。 | 100 |
| rmtrash | [tbxark/rmtrash](https://github.com/tbxark/rmtrash) | 命令行 | Swift | 106 | 否 | macOS 命令行工具 rm 的替代方案，用于将文件移动到废纸篓。 | 327 |
| VibeGo | [xxnuo/VibeGo](https://github.com/xxnuo/VibeGo) | 命令行 | TypeScript | 104 | 否 | Vibe Coding 的开源 Web IDE，支持 Claude Code、Gemini CLI、CodeX、OpenCode 等。 | 389 |
| TITAN PLANET | [t8nlab/titanpl](https://github.com/t8nlab/titanpl) | 命令行 | JavaScript | 103 | 否 | 一个挺有创意的项目，本身是一个 JavaScript 后端框架，但可以编译成单个 Rust 二进制包，从而大大提高执行速度。（已迁移至 t8nlab/titanpl） | 396 |
| gitstats | [shenxianpeng/gitstats](https://github.com/shenxianpeng/gitstats) | 命令行 | Python | 102 | 否 | 命令行工具，生成 Git 仓库的统计数据。 | 380 |
| qrgo | [elsesiy/qrgo](https://github.com/elsesiy/qrgo) | 命令行 | Go | 101 | 否 | 命令行生成二维码的工具。 | 64 |
| wtf | [dlenski/wtf](https://github.com/dlenski/wtf) | 命令行 | Python | 100 | 否 | 一个 Python 命令行脚本，用来处理文本文件各种多余的空行空格，提供多种配置项。 | 232 |
| GuestPass | [fengyiqicoder/guestpass](https://github.com/fengyiqicoder/guestpass) | 命令行 | JavaScript | 99 | 否 | 这个工具可以把 Claude Code、Codex、Gemini CLI 的会话，变成一个链接，通过 Cloudflare tunnel 分享出去。访问该链接，就能实时访问/... | 421 |
| dmcheck | [PlayerYK/dmcheck](https://github.com/PlayerYK/dmcheck) | 命令行 | Go | 98 | 否 | 检查某个主题词的域名占用情况。 | 392 |
| frp-tunnel-cli | [openapphub/frpc-cli](https://github.com/openapphub/frpc-cli) | 命令行 | Shell | 92 | 否 | 内网穿透工具 frp 的一个客户端辅助 Bash 脚本，简化隧道的创建和管理。 | 367 |
| teemux | [gajus/teemux](https://github.com/gajus/teemux) | 命令行 | TypeScript | 91 | 否 | 一个基于 JS 语言的命令行工具，将多个进程输出的日志放在一处查看，可以命令行查看，也可以浏览器查看。 | 383 |
| CMDLLM | [yexia553/cmdllm](https://github.com/yexia553/cmdllm) | 命令行 | Python | 88 | 否 | 一个开源工具，可以为任何命令行工具引入大模型，比如在 Docker 命令行里面，用自然语言进行操作 Docker。 | 344 |
| pwgen | [kherrick/pwgen](https://github.com/kherrick/pwgen) | 命令行 | HTML | 84 | 否 | 一个 WASM 模块，用来生成随机密码，可以在命令行使用，也可以作为自定义元素插入网页。 | 100 |
| AI Contribution Tracker | [debugtheworldbot/ai-credit](https://github.com/debugtheworldbot/ai-credit) | 命令行 | TypeScript | 83 | 否 | 开源的命令行工具，统计代码仓库里 AI 的贡献，支持多种 AI 混用的情况。 | 384 |
| vtui-repl | [webfansplz/vtui-repl](https://github.com/webfansplz/vtui-repl) | 命令行 | Vue | 82 | 否 | 一个 Node.js 工具，在命令行显示两个方框，一个输入代码，一个显示结果。 | 234 |
| Git PR AI | [leochiu-a/git-pr-ai](https://github.com/leochiu-a/git-pr-ai) | 命令行 | TypeScript | 80 | 否 | 一个命令行工具，跟 JIRA 配套，可以直接从 JIRA Ticket 生成 Git 分支，并带有 AI 功能。 | 374 |
| OpenApi 接口代码生成器 | [otk-final/openapi-codegen](https://github.com/otk-final/openapi-codegen) | 命令行 | Go | 80 | 否 | 一个命令行工具，根据 OpenAPI （swagger）文档，生成各种编程语言的客户端接口代码。 | 347 |
| SimpleMockServer | [couriourc/mock_server](https://github.com/couriourc/mock_server) | 命令行 | TypeScript | 75 | 否 | 一个简单的 Mock 服务器，可以将静态文件作为 API 接口的 JSON 数据返回。 | 317 |
| PowerLens | [luyangkk/powerlens](https://github.com/luyangkk/powerlens) | 命令行 | Shell | 75 | 否 | Oh-My-Zsh 插件，在命令行提示符实时展示电源功率、电池、CPU、CPU 温度、风扇转速、内存和网络流量。 | 401 |
| Codex Viz | [onewesong/codex-viz](https://github.com/onewesong/codex-viz) | 命令行 | TypeScript | 73 | 否 | OpenAI 公司的编程工具 Codex 的本地数据统计面板。 | 385 |
| DiffTape | [Hugohong258/difftape](https://github.com/Hugohong258/difftape) | 命令行 | JavaScript | 70 | 否 | 将代码 Diff 变成一段 SVG 动画。 | 424 |
| AVC | [study8677/Agent_View_Controller-AVC](https://github.com/study8677/Agent_View_Controller-AVC) | 命令行 | JavaScript | 70 | 否 | 将 AI Agent 终端的确认文字，变成可交互的网页弹窗，可以作为 Agent 的 Skill 使用。 | 397 |
| ConfigCenterComparer | [hxz393/ConfigCenterComparer](https://github.com/hxz393/ConfigCenterComparer) | 命令行 | Python | 68 | 否 | 一款配置中心对比工具，可以比较不同配置中心的配置数据，只支持 Windows 平台。 | 279 |
| Issue2File | [ibarryyan/issue2file](https://github.com/ibarryyan/issue2file) | 命令行 | Go | 60 | 否 | 一个 Go 语言编写的工具，一键将 GitHub 仓库的所有 issue 导出，保存为 Markdown 文件。 | 359 |
| claude-msync | [debugtheworldbot/msync](https://github.com/debugtheworldbot/msync) | 命令行 | JavaScript | 55 | 否 | 一个命令行工具，导出 claude code 的记忆（memory），然后输入 Claude 客户端或其他 AI Agent。 | 393 |
| vscode-stylelint-plus | [hex-ci/vscode-stylelint-plus](https://github.com/hex-ci/vscode-stylelint-plus) | 命令行 | JavaScript | 53 | 否 | 一个 VSCode 插件，对 CSS、SCSS、Less 等进行代码检查。 | 387 |
| react-class-to-fc | [yklydxtt/react-class-to-fc](https://github.com/yklydxtt/react-class-to-fc) | 命令行 | JavaScript | 52 | 否 | 一个将 React 的 class 组件转成 function 组件的命令行工具。 | 173 |
| fuckssh | [hczs/fuckssh](https://github.com/hczs/fuckssh) | 命令行 | Go | 50 | 否 | 命令行工具，封装了 SSH 相关命令，为服务器密钥配置提供交互式向导。 | 399 |
| logForShell | [7ippo/logForShell](https://github.com/7ippo/logForShell) | 命令行 | Shell | 46 | 否 | Bash 的日志工具，出错时打印调用堆栈，方便快速定位问题和源文件。 | 73 |
| Gmail 分析器 | [mhasbini/gmail_analyzer](https://github.com/mhasbini/gmail_analyzer) | 命令行 | Python | 40 | 否 | 命令行工具，可以显示你的 Gmail 邮箱的统计数据。（已迁移至 mhasbini/gmail_analyzer） | 94 |
| wtf-cli | [haixiangyan/wtf-cli](https://github.com/haixiangyan/wtf-cli) | 命令行 | JavaScript | 37 | 否 | 一个查询字母缩写含义的命令行工具，比如缩写 OS 代表 Operation System，数据来自abbreviations.com。（已迁移至 haixiangyan/wtf-cli） | 70 |
| Termina | [Lyra-Language/termina](https://github.com/Lyra-Language/termina) | 命令行 | Shell | 33 | 否 | 一个终端模拟器，特点就是它的命令行是真正的文本编辑器，输入都在窗口底部的输入框，编辑完成后，命令才传给提示符，参见这篇介绍文章。 | 424 |
| pipshow | [prahladyeri/pipshow](https://github.com/prahladyeri/pipshow) | 命令行 | Python | 31 | 否 | 一个查看 PyPi 软件包信息的命令行工具。 | 61 |
| PySInfo | [EasyCam/Pysinfo](https://github.com/EasyCam/Pysinfo) | 命令行 | Python | 30 | 否 | 一个 Python 脚本，用来在命令行显示系统信息，类似于 fastfetch。 | 376 |
| firefox_explore | [mattarderne/firefox_explore](https://github.com/mattarderne/firefox_explore) | 命令行 | Python | 25 | 否 | 一个本地工具，用来分析 Firefox 的浏览历史，比如最常访问的网址、一天各个时段的浏览统计等等。 | 161 |
| twitter2facebook | [gslin/twitter2facebook](https://github.com/gslin/twitter2facebook) | 命令行 | Python | 22 | 否 | 推特同步到 Facebook 的工具，最大特点是不使用 Facebook API，而是使用无头版的 Chrome。（已归档） | 35 |
| GCS | [aeroxy/google-cloud-shell-cli](https://github.com/aeroxy/google-cloud-shell-cli) | 命令行 | Rust | 15 | 否 | 谷歌云的非官方命令行客户端，可以从命令行登录谷歌云的主机，进行各种操作。 | 420 |
| MHtool | [sudo1123/MHtool](https://github.com/sudo1123/MHtool) | 命令行 | Python | 7 | 否 | 一个命令行的 Python 数学工具包，一个脚本集成了数学计算、数据处理和图形绘制功能。（已归档） | 370 |
| bilibili2local | [sansui-orz/bilibili2local](https://github.com/sansui-orz/bilibili2local) | 命令行 | JavaScript | 4 | 否 | bilibili 视频命令行下载工具。 | 205 |
| llmc | [guoriyue/llmc](https://github.com/guoriyue/llmc) | 命令行 | 未知 | 2 | 否 | 一个开源的命令行工具，输入自然语言，执行需要的 shell 操作。 | 322 |
| ktmm | [ao/ktmm](https://github.com/ao/ktmm) | 命令行 | Rust | 1 | 否 | 有时候，系统通过鼠标判断用户是否走开了。这个工具可以让鼠标保持运行。 | 25 |
| fastmac | [fastai/fastmac](https://github.com/fastai/fastmac) | 命令行 | 未知 | 未知 | 否 | 有时候，你需要 Mac 电脑的环境，但是手边又没有 mac 电脑。这个工具利用 GitHub Actions 提供的资源，让你可以免费使用 Mac 的命令行环境，不过只能使用...（仓库因 ToS 被限制访问） | 125 |
| rust-stakeholder | [giacomo-b/rust-stakeholder](https://github.com/giacomo-b/rust-stakeholder) | 命令行 | 未知 | 未知 | 否 | 一个命令行工具，唯一作用就是让你的终端显得很忙，源源不断有输出，适合摸鱼。（仓库不可访问） | 342 |
| BaiduPCS-Go | [iikira/BaiduPCS-Go](https://github.com/iikira/BaiduPCS-Go) | 命令行 | 未知 | 未知 | 否 | 百度网盘的命令行客户端，使用 Go 语言开发。（仓库不可访问） | 35 |
| tetris | [k-vernooy/tetris](https://github.com/k-vernooy/tetris) | 命令行 | 未知 | 未知 | 否 | 命令行的俄罗斯方块游戏。（仓库不可访问） | 139 |
| TouchFS | [kristerhedfors/touchfs](https://github.com/kristerhedfors/touchfs) | 命令行 | 未知 | 未知 | 否 | 一个很有创意的 AI 命令行工具，用它加载目录后，直接输入文件名，就能自动生成想要的文件。比如，输入`touch README.md`，就会自动生成自述文件。（仓库不可访问） | 356 |
| 0x0.st | [lachs0r/0x0](https://github.com/lachs0r/0x0) | 命令行 | 未知 | 0 | 否 | 一个开源的命令行文件上传服务，不超过 512MB 的文件可以免费保存30天。 | 62 |
| GateShift | [ourines/GateShift](https://github.com/ourines/GateShift) | 命令行 | 未知 | 未知 | 否 | 一个 Go 语言写的命令行工具，用于一行命令切换网关，适合同时有 OpenWrt 路由和默认路由的环境。（仓库不可访问） | 343 |
| youtube-dl-interactive | [synox/youtube-dl-interactive](https://github.com/synox/youtube-dl-interactive) | 命令行 | 未知 | 未知 | 否 | 具有互动界面的命令行 Youtube 下载器，基于 youtube-dl。（仓库不可访问） | 63 |
| kasaya | [syscolabs/kasaya](https://github.com/syscolabs/kasaya) | 命令行 | 未知 | 未知 | 否 | 一个命令行的浏览器自动化脚本执行器。（仓库不可访问） | 105 |
| progress | [Xfennec/progress](https://github.com/Xfennec/progress) | 命令行 | 未知 | 未知 | 否 | Linux 命令行工具，让 cp、mv、dd 等操作显示进度条。（仓库不可访问） | 309 |

## 桌面应用

| 名称 | GitHub | 工具类型 | 开发语言 | star 数 | 是否纯前端 | 简介 | 来源期号 |
| --- | --- | --- | --- | ---: | --- | --- | --- |
| CC Switch | [farion1231/cc-switch](https://github.com/farion1231/cc-switch) | 桌面应用 | Rust | 164019 | 否 | 一个跨平台桌面应用，一键切换 Claude Code / Codex / Gemini CLI 的底层模型，以及完成其他的管理设置。 | 381 |
| Microsoft PowerToys | [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | 桌面应用 | C | 142957 | 否 | 微软推出的 Windows 扩展工具集，包含不少有用的小工具，比如颜色选择器、图像大小调整器、快捷键指南等等。 | 187 |
| OmniVoice Studio | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | 桌面应用 | Python | 135517 | 否 | 视频配音的 AI 桌面应用，支持语音翻译和克隆，无需 API 密钥和云端服务，完全本地生成。（已迁移至 debpalash/VoiceStudio） | 393 |
| tauri | [tauri-apps/tauri](https://github.com/tauri-apps/tauri) | 桌面应用 | Rust | 114164 | 否 | 一个使用各平台的 WebView 控件，构建跨平台桌面应用的 JavaScript 框架。 | 94、114 |
| playwright | [microsoft/playwright](https://github.com/microsoft/playwright) | 桌面应用 | TypeScript | 103411 | 否 | 一个支持 Chrome、Safari、Firefox、Edge 的浏览器自动化工具，即一个自动化脚本对所有浏览器都有效，由 Puppeteer 团队出品。 | 92 |
| OpenCut | [OpenCut-app/OpenCut](https://github.com/OpenCut-app/OpenCut) | 桌面应用 | TypeScript | 101067 | 否 | 开源的视频编辑软件，目标是成为剪映的替代品，目前只有 Web 版。 | 357 |
| Ventoy | [ventoy/Ventoy](https://github.com/ventoy/Ventoy) | 桌面应用 | C | 82419 | 否 | 一个 U 盘的启动盘制作工具，直接把系统镜像文件复制到 U 盘即可。它支持电脑启动时，从多个系统镜像文件里面选择一个启动。 | 176 |
| marktext | [marktext/marktext](https://github.com/marktext/marktext) | 桌面应用 | TypeScript | 65292 | 否 | 一个跨平台的桌面 Markdown 编辑器。 | 85 |
| Upscayl | [upscayl/upscayl](https://github.com/upscayl/upscayl) | 桌面应用 | TypeScript | 54889 | 否 | 一个开源软件，可以将图片从低分辨率变成高分辨率，变得更清晰。 | 230 |
| Windows in container | [dockur/windows](https://github.com/dockur/windows) | 桌面应用 | Shell | 54637 | 否 | Docker 容器里运行 Windows 系统，可选择 Win7，Win10，Win11 等，支持自动激活，还支持远程桌面连接。 | 292、337 |
| Fooocus | [lllyasviel/Fooocus](https://github.com/lllyasviel/Fooocus) | 桌面应用 | Python | 54151 | 否 | 一个桌面应用，可以在离线条件下，通过文本生成图片。 | 274 |
| container | [apple/container](https://github.com/apple/container) | 桌面应用 | Swift | 52809 | 否 | 苹果官方发布的 Mac 电脑运行 Linux 容器的工具。也就是说，Mac 电脑可以不装 Docker，就运行 Docker 容器。 | 352 |
| Bruno | [usebruno/bruno](https://github.com/usebruno/bruno) | 桌面应用 | JavaScript | 49005 | 否 | 一个开源的 API 调试的桌面客户端，类似于 Postman。 | 337 |
| Rocket.Chat | [RocketChat/Rocket.Chat](https://github.com/RocketChat/Rocket.Chat) | 桌面应用 | TypeScript | 46822 | 否 | 一款开源的聊天软件，服务端、桌面端、手机 App 都提供。 | 223 |
| Sniffnet | [GyulyVGC/sniffnet](https://github.com/GyulyVGC/sniffnet) | 桌面应用 | Rust | 44214 | 否 | 一个跨平台桌面应用，用来追踪监控网络流量，并以可视化的方式呈现。 | 263 |
| Handy | [cjpais/Handy](https://github.com/cjpais/Handy) | 桌面应用 | Rust | 43837 | 否 | 免费、开源的跨平台桌面应用，用来语音转文本。 | 370 |
| Open Screen | [siddharthvaddem/openscreen](https://github.com/siddharthvaddem/openscreen) | 桌面应用 | TypeScript | 40035 | 否 | 跨平台的桌面应用，用来录屏后制作介绍视频，提供各种配套编辑功能。（已归档） | 392 |
| trilium | [TriliumNext/Trilium](https://github.com/TriliumNext/Trilium) | 桌面应用 | TypeScript | 39664 | 否 | 一个开源的笔记软件，可以安装桌面版，也可以自己架设服务器，使用它提供 Web 界面。（已迁移至 TriliumNext/Trilium） | 43、110 |
| Recordly | [webadderallorg/Recordly](https://github.com/webadderallorg/Recordly) | 桌面应用 | TypeScript | 38884 | 否 | 开源的录屏与编辑工具，适用于制作演示、产品展示、教程、讲解视频等，可以录制整个屏幕或单个窗口，并直接进入编辑器。（已迁移至 webadderallorg/Recordly） | 393 |
| Next AI Draw.io | [DayuanJiang/next-ai-draw-io](https://github.com/DayuanJiang/next-ai-draw-io) | 桌面应用 | TypeScript | 37708 | 否 | 通过自然语言命令，生成并修改 draw.io 流程图的网页应用，代码开源。 | 377 |
| ntfy.sh | [binwiederhier/ntfy](https://github.com/binwiederhier/ntfy) | 桌面应用 | Go | 36325 | 否 | 消息推送工具，向手机和桌面电脑推送消息，可以自搭建，也可以使用官方服务器，参见介绍文章。 | 350 |
| MonitorControl | [MonitorControl/MonitorControl](https://github.com/MonitorControl/MonitorControl) | 桌面应用 | Swift | 35095 | 否 | Mac 电脑小工具，可以在系统菜单栏显示亮度、对比度、音量滑块。 | 116 |
| Lima | [abiosoft/colima](https://github.com/abiosoft/colima) | 桌面应用 | Go | 32157 | 否 | Mac 电脑上的 Linux 虚拟机，用来在苹果笔记本玩 Linux。另有一个基于它的 Mac 专用 Docker 运行环境 Colima。 | 309 |
| flameshot | [flameshot-org/flameshot](https://github.com/flameshot-org/flameshot) | 桌面应用 | C++ | 32008 | 否 | 功能很强的桌面截图软件，支持 Windows 和 Linux。 | 147 |
| DeepFaceLive | [iperov/DeepFaceLive](https://github.com/iperov/DeepFaceLive) | 桌面应用 | Python | 31003 | 否 | 一个桌面软件，进行深度学习训练后，可以在视频直播和视频会议里面实时换脸。（已归档） | 179 |
| Readest | [readest/readest](https://github.com/readest/readest) | 桌面应用 | TypeScript | 27749 | 否 | 一款开源电子书阅读器，跨平台桌面应用，基于 Next.js 15和 Tauri v2。（已迁移至 readest/readest） | 329 |
| PicGo | [Molunerfinn/PicGo](https://github.com/Molunerfinn/PicGo) | 桌面应用 | TypeScript | 27604 | 否 | 一个桌面工具，直接将图片上传到选定的图床，返回上传后的图片 URL。 | 58 |
| responsively | [responsively-org/responsively-app](https://github.com/responsively-org/responsively-app) | 桌面应用 | TypeScript | 25659 | 否 | 一个方便的桌面软件，集成了开发和调试响应式网页的各种功能。 | 124 |
| BongoCat | [ayangweb/BongoCat](https://github.com/ayangweb/BongoCat) | 桌面应用 | Rust | 25357 | 否 | 一款开源的桌面宠物，支持 macOS、Windows 和 Linux。 | 347 |
| DownKyi | [leiurayer/downkyi](https://github.com/leiurayer/downkyi) | 桌面应用 | 未知 | 24286 | 否 | Windows 桌面软件，用来下载 B 站视频，支持批量下载，支持8K、HDR、杜比视界，提供工具箱（音视频提取、去水印等）。 | 207 |
| notable | [notable/notable](https://github.com/notable/notable) | 桌面应用 | 未知 | 23473 | 否 | 一个用 Markdown 语法做笔记的桌面软件。（已迁移至 notable/notable） | 42 |
| Yaak | [mountain-loop/yaak](https://github.com/mountain-loop/yaak) | 桌面应用 | Rust | 19687 | 否 | 一个测试 API 的开源桌面软件，功能比较全。 | 340 |
| Seelen UI | [eythaann/Seelen-UI](https://github.com/eythaann/Seelen-UI) | 桌面应用 | Rust | 19188 | 否 | 一个 Windows 应用，可以让 Windows 桌面变得像 Mac 桌面，同时集成了工作区和平铺式窗口管理器，参见介绍文章。 | 366 |
| bitbar | [matryer/xbar](https://github.com/matryer/xbar) | 桌面应用 | Go | 18084 | 否 | 将任何脚本或程序的输出直接放在 macOS 菜单栏的工具。（已迁移至 matryer/xbar） | 61 |
| SurfSense | [MODSetter/SurfSense](https://github.com/MODSetter/SurfSense) | 桌面应用 | Python | 17575 | 否 | AI 笔记本，谷歌 NotebookLM 的开源替代品。 | 405 |
| OpenIDEA | [l0ng-ai/openidea](https://github.com/l0ng-ai/openidea) | 桌面应用 | TypeScript | 17151 | 否 | 一个开源的桌面 IDE，保留 IntelliJ IDEA 的使用习惯，底层用 Rust + Tauri 2 重写。 | 417 |
| AltTab | [lwouis/alt-tab-macos](https://github.com/lwouis/alt-tab-macos) | 桌面应用 | Swift | 16692 | 否 | 这个软件可以让 Mac 电脑具备 Windows 的 alt + tab 键的功能，方便地切换各个窗口。 | 262 |
| Hidden Bar | [consolelabs/hidden](https://github.com/consolelabs/hidden) | 桌面应用 | Swift | 15964 | 否 | Mac 电脑的软件，可以隐藏/展开系统状态栏的图标。（已迁移至 consolelabs/hidden） | 91 |
| komorebi | [LGUG2Z/komorebi](https://github.com/LGUG2Z/komorebi) | 桌面应用 | Rust | 15515 | 否 | Windows 系统的窗口管理器，自动在桌面编排多个应用程序窗口。 | 261 |
| Notesnook | [streetwriters/notesnook](https://github.com/streetwriters/notesnook) | 桌面应用 | TypeScript | 15117 | 否 | 一个端对端加密的开源笔记本，有 Web 版和跨平台的桌面版。 | 306 |
| CrossDesk | [kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) | 桌面应用 | C++ | 14877 | 否 | 一个轻量级的跨平台远程桌面软件。 | 369 |
| XPipe | [xpipe-io/xpipe](https://github.com/xpipe-io/xpipe) | 桌面应用 | Java | 14713 | 否 | 一个跨平台桌面应用，通过 SSH 在图形界面上管理远程服务器。 | 317、341 |
| daedalOS | [DustinBrett/daedalOS](https://github.com/DustinBrett/daedalOS) | 桌面应用 | JavaScript | 13139 | 否 | 浏览器里面的虚拟桌面环境，代码开源。 | 383 |
| vnote | [vnotex/vnote](https://github.com/vnotex/vnote) | 桌面应用 | C++ | 13125 | 否 | 一个写 Markdown 笔记的桌面应用，跨平台。（已迁移至 vnotex/vnote） | 10 |
| robotjs | [octalmage/robotjs](https://github.com/octalmage/robotjs) | 桌面应用 | C | 12782 | 否 | 一个 Node.js 的桌面自动化脚本库，支持 Mac、Windows 和 Linux。 | 114 |
| SketchyBar | [FelixKratz/SketchyBar](https://github.com/FelixKratz/SketchyBar) | 桌面应用 | C | 12708 | 否 | 一个 Mac 电脑的菜单栏替换品。 | 207 |
| gridea | [getgridea/gridea](https://github.com/getgridea/gridea) | 桌面应用 | TypeScript | 10200 | 否 | 一款跨平台桌面软件，可以在本地将 Markdown 文档编译成静态博客，然后发布到 GitHub Pages 或 Coding Pages。 | 58 |
| Pock | [pock/pock](https://github.com/pock/pock) | 桌面应用 | Swift | 10169 | 否 | 把 Mac 电脑的 Dock 放到 TouchBar 的工具。（已迁移至 pock/pock） | 54 |
| webtorrent-desktop | [webtorrent/webtorrent-desktop](https://github.com/webtorrent/webtorrent-desktop) | 桌面应用 | JavaScript | 10162 | 否 | 一个 BT 下载的跨平台桌面客户端，可以一边下载一边观看视频。它使用 WebTorrent 协议，所以实际上是一个网页应用，用 Electron 包装成桌面软件。 | 117 |
| Secretive | [maxgoedjen/secretive](https://github.com/maxgoedjen/secretive) | 桌面应用 | Swift | 9812 | 否 | Mac 电脑的 SSH 密钥管理工具，支持使用 Touch ID 或 Apple Watch 进行身份验证，通过后才能访问密钥。 | 275 |
| MusicFree 桌面版 | [maotoumao/MusicFreeDesktop](https://github.com/maotoumao/MusicFreeDesktop) | 桌面应用 | TypeScript | 9597 | 否 | 一个开源的音乐播放器，通过插件支持各种音源，参见示例插件库。 | 270 |
| WhatCable | [darrylmorley/whatcable](https://github.com/darrylmorley/whatcable) | 桌面应用 | Swift | 9572 | 否 | macOS 的顶部菜单栏应用，可以显示当前插入电脑的 usb-c 电缆特征。 | 404 |
| 安读 | [Anxcye/anx-reader](https://github.com/Anxcye/anx-reader) | 桌面应用 | Dart | 9539 | 否 | 一款使用 Flutter 编写的桌面读书软件，支持 WebDAV 同步。 | 301 |
| WhiteSur | [vinceliuice/WhiteSur-gtk-theme](https://github.com/vinceliuice/WhiteSur-gtk-theme) | 桌面应用 | CSS | 9521 | 否 | 一个类似 Mac 的 Linux GTK 桌面主题。 | 339 |
| NodeGui | [nodegui/nodegui](https://github.com/nodegui/nodegui) | 桌面应用 | C++ | 9228 | 否 | 一个类似 Electron 的跨平台桌面应用开发框架，底层技术是 Node.js + Qt5。 | 150 |
| Noi | [lencx/Noi](https://github.com/lencx/Noi) | 桌面应用 | TypeScript | 9093 | 否 | 跨平台的桌面应用，在一个界面里面集成了多个 AI 网站，支持复用提示，以及同时向多款 AI 提问。 | 289 |
| Sloth | [sveinbjornt/Sloth](https://github.com/sveinbjornt/Sloth) | 桌面应用 | Objective-C | 9019 | 否 | Mac 系统的桌面应用，显示当前所有正在运行的进程、打开的文件和系统连接（socket），基本上就是 lsof 命令的图形界面。 | 48 |
| Neutralinojs | [neutralinojs/neutralinojs](https://github.com/neutralinojs/neutralinojs) | 桌面应用 | C | 8729 | 否 | 一个使用系统原生组件开发桌面应用的框架，相比 Electron，好处就是打包出来的体积比较小。 | 16 |
| Skills Manager | [xingkongliang/skills-manager](https://github.com/xingkongliang/skills-manager) | 桌面应用 | Rust | 8253 | 否 | 一个 macOS 桌面应用，统一管理 Skill 文件，保存在目录 ~/.skills-manager 目录，然后一键同步到各种 AI 工具。 另有一个同类的 Skills... | 387 |
| revery | [revery-ui/revery](https://github.com/revery-ui/revery) | 桌面应用 | Reason | 8025 | 否 | 一个构建跨平台桌面应用的框架，跟 Flutter 的思路有点像，也是内置了自己的控件，保证了跨平台一致的体验。它使用 Reason 语言编写，使用 React + Redux。 | 46 |
| DeskPad | [Stengo/DeskPad](https://github.com/Stengo/DeskPad) | 桌面应用 | Swift | 7990 | 否 | 一个开源的 Mac 应用，在应用窗口里面，新建一个虚拟桌面，便于当众演示或分享给他人。 | 335 |
| AutoCut | [mli/autocut](https://github.com/mli/autocut) | 桌面应用 | Python | 7898 | 否 | 这是一个视频编辑软件，通过编辑字幕文件，完成视频剪切，适合课程/讲座类视频的编辑。如果视频没有字幕，也可以自动生成。 | 231 |
| BleachBit | [bleachbit/bleachbit](https://github.com/bleachbit/bleachbit) | 桌面应用 | Python | 7884 | 否 | 著名的跨平台桌面应用，用来清理各种浏览器的垃圾文件。 | 395 |
| ArcReel | [ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) | 桌面应用 | Python | 7821 | 否 | 开源的 AI 视频生成工作台，输入一本小说，自动完成剧本、人物设计、分镜、短视频生成。 | 391 |
| Electron fiddle | [electron/fiddle](https://github.com/electron/fiddle) | 桌面应用 | TypeScript | 7802 | 否 | 一个 Electron 的实验环境。对于小型项目，把代码贴进去，自动编译出一个 Electron 窗口供调试。编辑完还可以把所有代码发上 GitHub Gist，用来分享。 | 20 |
| Dayflow | [JerryZLiu/Dayflow](https://github.com/JerryZLiu/Dayflow) | 桌面应用 | Swift | 7650 | 否 | 开源的 macOS 桌面应用，可以生成电脑屏幕一天的时间占用。它每秒截一次屏，然后交给 AI 分析，生成你一天活动的时间线。 | 371 |
| Publii | [GetPublii/Publii](https://github.com/GetPublii/Publii) | 桌面应用 | HTML | 7445 | 是 | 一个生成静态网站的内容管理系统，所有管理都在本地进行，生成静态网页之后推送到服务器。 | 20 |
| CloudFlare-ImgBed | [MarSeventh/CloudFlare-ImgBed](https://github.com/MarSeventh/CloudFlare-ImgBed) | 桌面应用 | JavaScript | 7100 | 否 | 基于 Cloudflare 的零成本图床系统及配套桌面端，支持 Docker 和无服务器部署。 | 405 |
| Frpc-Desktop | [luckjiawei/frpc-desktop](https://github.com/luckjiawei/frpc-desktop) | 桌面应用 | Rust | 7022 | 否 | 内网穿透工具 frp 的跨平台桌面客户端。 | 313 |
| xrdp | [neutrinolabs/xrdp](https://github.com/neutrinolabs/xrdp) | 桌面应用 | C | 6817 | 否 | 微软远程桌面协议 RDP 的开源客户端，支持多个平台，可以远程登录其他计算机的桌面环境。 | 112 |
| goldendict | [goldendict/goldendict](https://github.com/goldendict/goldendict) | 桌面应用 | C++ | 6762 | 否 | 一个基于 QT 的桌面词典，支持 Windows / Mac / Linux 平台。 | 58 |
| Bananas | [dont-be-evil-company/p2p.kiwi](https://github.com/dont-be-evil-company/p2p.kiwi) | 桌面应用 | TypeScript | 6643 | 否 | 一款跨平台的桌面应用，利用点对点连接与其他人共享您的屏幕，无需帐户或任何服务器（初始连接除外）。（已迁移至 dont-be-evil-company/p2p.kiwi） | 328 |
| DeepChat | [ThinkInAIXYZ/deepchat](https://github.com/ThinkInAIXYZ/deepchat) | 桌面应用 | TypeScript | 6466 | 否 | 基于 Vue 的桌面 AI 客户端，支持各类主流 AI 模型。 | 369 |
| wechatDataBackup | [git-jiadong/wechatDataBackup](https://github.com/git-jiadong/wechatDataBackup) | 桌面应用 | 未知 | 6405 | 否 | Windows 桌面 PC 端的微信聊天记录一键导出。 | 330 |
| Abogen | [denizsafak/abogen](https://github.com/denizsafak/abogen) | 桌面应用 | Python | 6358 | 否 | 一个跨平台的桌面应用，将 ePub/PDF/text 文件转成有声书。 | 397 |
| Lunar | [alin23/Lunar](https://github.com/alin23/Lunar) | 桌面应用 | Swift | 5748 | 否 | 调节 Mac 电脑外接显示器亮度的软件，可以根据时间，自动调节亮度。 | 123 |
| Eoapi | [Postcatlab/postcat](https://github.com/Postcatlab/postcat) | 桌面应用 | JavaScript | 5522 | 否 | 开源的 API 管理和测试 APP。（已迁移至 Postcatlab/postcat） | 204 |
| KasmVNC | [kasmtech/KasmVNC](https://github.com/kasmtech/KasmVNC) | 桌面应用 | C++ | 5435 | 否 | 一个远程桌面的 VNC 软件，不需要客户端，只要服务器安装后，就可以通过浏览器访问。类似的软件还有 Apache Guacamole。 | 308 |
| Colanode | [colanode/colanode](https://github.com/colanode/colanode) | 桌面应用 | TypeScript | 5269 | 否 | 团队协作软件，包括文档（类似 notion）和聊天（类似 slack）功能，使用 JS 语言编写。 | 358 |
| MQTTX | [emqx/MQTTX](https://github.com/emqx/MQTTX) | 桌面应用 | TypeScript | 5129 | 否 | 一款跨平台的 MQTT 消息网关的开源桌面客户端，可以用来测试消息收发。 | 88 |
| Falcon | [plotly/falcon](https://github.com/plotly/falcon) | 桌面应用 | JavaScript | 5088 | 否 | 一个开源的 SQL 编辑器，可以查看查询结果。（已归档） | 104 |
| ghostwriter | [KDE/ghostwriter](https://github.com/KDE/ghostwriter) | 桌面应用 | C++ | 5081 | 否 | 一个 Markdown 桌面编辑器，支持 Windows 和 Linux。设计思想是保持强大功能的同时，对写作产生最小干扰，提供全屏的简洁模式。（已迁移至 KDE/ghostwriter） | 150 |
| SwiftBar | [swiftbar/SwiftBar](https://github.com/swiftbar/SwiftBar) | 桌面应用 | Swift | 4911 | 否 | 一个开源工具，可以定制 Mac 电脑的菜单栏，提供大量小组件。 | 209 |
| WebUI | [webui-dev/webui](https://github.com/webui-dev/webui) | 桌面应用 | C | 4670 | 否 | 一个跨平台的桌面应用的打包程序，允许你直接将浏览器作为桌面应用的前端，比 Electron 要轻量化很多，同时又避免使用 WebView。 | 310 |
| fsearch | [cboxdoerfer/fsearch](https://github.com/cboxdoerfer/fsearch) | 桌面应用 | C | 4601 | 否 | Linux 的桌面应用，用来文件搜索，可以替代 find 命令。 | 23 |
| StreamCap | [ihmily/StreamCap](https://github.com/ihmily/StreamCap) | 桌面应用 | Python | 4582 | 否 | 一个桌面应用（支持 Windows 和 Mac），基于 FFmpeg 进行直播录制，覆盖40+国内外主流直播平台。 | 343 |
| betwixt | [kdzwinel/betwixt](https://github.com/kdzwinel/betwixt) | 桌面应用 | JavaScript | 4548 | 否 | 一个使用 Chrome 控制台的网络面板，可以查看命令行 HTTP 请求的工具。 | 36 |
| P2P Remote Desktop | [miroslavpejic85/p2p](https://github.com/miroslavpejic85/p2p) | 桌面应用 | C# | 4107 | 否 | 一个开源的 Windows 远程桌面工具，直接运行可执行文件打开远程桌面，无需配置和安装。 | 362 |
| GithubStarsManager | [AmintaCCCP/GithubStarsManager](https://github.com/AmintaCCCP/GithubStarsManager) | 桌面应用 | TypeScript | 4097 | 否 | 用 AI 管理你的 GitHub Stars，自动对项目进行分类，支持自然语言搜索。 | 360 |
| Daytripper | [dekuNukem/daytripper](https://github.com/dekuNukem/daytripper) | 桌面应用 | C | 4036 | 否 | 这个开源项目是一个 USB 接口的激光传感器，能够感知周围物体的运动。作者举了一个很有趣的用例，老板走过来，它能立刻感知到，自动将计算机切换到工作桌面。 | 164 |
| Boost Note | [BoostIO/BoostNote-App](https://github.com/BoostIO/BoostNote-App) | 桌面应用 | TypeScript | 4035 | 否 | 一个笔记软件，有 Web 版和跨平台的桌面 App。（已归档；已迁移至 BoostIO/BoostNote-App） | 92 |
| pagedraw | [Pagedraw/pagedraw](https://github.com/Pagedraw/pagedraw) | 桌面应用 | CoffeeScript | 3551 | 否 | 一个 UI 原型设计的桌面软件，可以输出 JSX 代码。 | 45、50 |
| react-proto | [React-Proto/react-proto](https://github.com/React-Proto/react-proto) | 桌面应用 | JavaScript | 3448 | 否 | React 应用的原型设计工具。 | 24 |
| cairoshell | [cairoshell/cairoshell](https://github.com/cairoshell/cairoshell) | 桌面应用 | C# | 3431 | 否 | Windows 系统的一个可定制的桌面环境。 | 90 |
| RAG Web UI | [rag-web-ui/rag-web-ui](https://github.com/rag-web-ui/rag-web-ui) | 桌面应用 | TypeScript | 3315 | 否 | 一个开源的 AI 桌面应用，可以上传文档，生成本地的知识库问答系统，基于 RAG（检索增强生成）技术。 | 337 |
| QualityScaler | [Djdefrag/QualityScaler](https://github.com/Djdefrag/QualityScaler) | 桌面应用 | Python | 3274 | 否 | 一个 Windows 桌面软件，可以提升图片和视频的分辨率，让它们变得更清晰。 | 239 |
| SikuliX | [oculix-org/SikuliX1](https://github.com/oculix-org/SikuliX1) | 桌面应用 | Java | 3251 | 否 | 一个桌面电脑的自动化工具，支持视觉触发。比如，屏幕出现某种图形，这个软件用 OpenCV 库识别以后，发现符合条件，就触发预先写好的自动化流程。（已归档；已迁移至 oculix-org/SikuliX1） | 199 |
| Jailer | [Wisser/Jailer](https://github.com/Wisser/Jailer) | 桌面应用 | Java | 3228 | 否 | 一个跨平台的桌面软件，用来浏览关系型数据库的关系模型。 | 273 |
| StemRoller | [stemrollerapp/stemroller](https://github.com/stemrollerapp/stemroller) | 桌面应用 | Svelte | 3211 | 否 | 这个工具可以将歌曲的人声和伴奏分离，生成单独的清唱音轨和伴奏音轨。我试用的效果很好。 但是，它只支持处理 Youtube 的视频。另外，CPU 占用很高，一首歌要处理10分钟... | 218 |
| LightProxy | [alibaba/lightproxy](https://github.com/alibaba/lightproxy) | 桌面应用 | TypeScript | 3207 | 否 | 一个本地的代理服务器，用于本地数据包捕获，可以实时 hosts 绑定、设置规则转发、mock 接口、修改请求和响应的内容等。 | 110 |
| NyaTerm | [nyakang/nyaterm](https://github.com/nyakang/nyaterm) | 桌面应用 | Rust | 3175 | 否 | 跨平台的桌面应用，将 SSH、终端会话、远程文件、认证信息、端口转发和配置备份放在同一个工作区。 | 398 |
| tusk | [klaudiosinani/tusk](https://github.com/klaudiosinani/tusk) | 桌面应用 | JavaScript | 3153 | 否 | 一个非官方的 Evernote 桌面客户端。（已迁移至 klaudiosinani/tusk） | 10 |
| ReadAny | [codedogQBY/ReadAny](https://github.com/codedogQBY/ReadAny) | 桌面应用 | TypeScript | 3119 | 否 | 桌面端 + 安卓端的电子书阅读工具，自带 AI 功能、语音朗读和多端同步。 | 390 |
| Automagica | [automagica/automagica](https://github.com/automagica/automagica) | 桌面应用 | Python | 3101 | 否 | 一个跨平台的桌面自动化工具，可以编写脚本，自动执行桌面操作。（已迁移至 automagica/automagica） | 66 |
| Chromely | [chromelyapps/Chromely](https://github.com/chromelyapps/Chromely) | 桌面应用 | C# | 2964 | 否 | Electron 的挑战者越来越多，这个是 .NET 框架包装的 Chrome 浏览器内核。你现在可以使用 .NET 开发类似 Electron 的桌面应用。（已归档；已迁移至 chromelyapps/Chromely） | 8 |
| MagicMirror | [idootop/MagicMirror](https://github.com/idootop/MagicMirror) | 桌面应用 | TypeScript | 2956 | 否 | 一个开源的桌面应用，一键 AI 换脸、换发型和穿搭。 | 327 |
| DataStation | [multiprocessio/datastation](https://github.com/multiprocessio/datastation) | 桌面应用 | TypeScript | 2944 | 否 | 一个桌面软件，将数据库 SQL 查询、脚本编程、数据可视化结合在一起。用户可以在一个窗口里面，完成数据的查询、处理和呈现。 | 177 |
| Biu | [wood3n/biu](https://github.com/wood3n/biu) | 桌面应用 | TypeScript | 2871 | 否 | 一个开源的跨平台桌面应用，基于 API 来搜索和播放 Bilibili 平台的音乐，支持登录获取收藏夹歌曲。 | 374 |
| 钉钉的非官方 Linux 版 | [nashaofu/dingtalk](https://github.com/nashaofu/dingtalk) | 桌面应用 | JavaScript | 2792 | 否 | 钉钉官方没有提供 Linux 版，作者用 Electron 和钉钉网页版打包了一个。（已归档） | 116 |
| Alexandria | [btpf/Alexandria](https://github.com/btpf/Alexandria) | 桌面应用 | TypeScript | 2723 | 否 | 一个开源的 Windows/Linux 的桌面软件，用来阅读各种电子书籍。 | 276 |
| wexond | [wexond/browser-base](https://github.com/wexond/browser-base) | 桌面应用 | TypeScript | 2712 | 否 | 一个在 Electron 里面使用 React 开发的浏览器。（已归档；已迁移至 wexond/browser-base） | 23 |
| MrRSS | [DevXDojo/MrRSS](https://github.com/DevXDojo/MrRSS) | 桌面应用 | Go | 2708 | 否 | 跨平台的开源桌面 RSS 阅读器，支持自动翻译、自动总结、新订阅源发现。（已迁移至 DevXDojo/MrRSS） | 378 |
| yovoice | [leemysw/yovoice](https://github.com/leemysw/yovoice) | 桌面应用 | TypeScript | 2640 | 否 | 一个桌面的本地 TTS 配音工具，支持音色复刻和情绪调节，可以按照文稿生成配音，语音在本地生成。 | 414 |
| Nigate | [hoochanlon/Free-NTFS-for-Mac](https://github.com/hoochanlon/Free-NTFS-for-Mac) | 桌面应用 | Swift | 2579 | 否 | 让 Mac 电脑读写 NTFS 磁盘的开源工具。 | 381 |
| Zedis | [vicanso/zedis](https://github.com/vicanso/zedis) | 桌面应用 | Rust | 2315 | 否 | Redis 的图形客户端，跨平台的桌面应用，不使用 Electron，而是使用 Rust + GPUI，性能更好。 | 380 |
| Mediary Scout | [fancydirty/mediary-scout](https://github.com/fancydirty/mediary-scout) | 桌面应用 | TypeScript | 2145 | 否 | 开源的搜剧 Agent，搜索各种资源，存入你的网盘，需要自己部署。 | 401 |
| 彩读｜ColorTxt | [ssnangua/ColorTxt](https://github.com/ssnangua/ColorTxt) | 桌面应用 | TypeScript | 2117 | 否 | 跨平台的 TXT 文件桌面阅读器，可以给内容上色，还支持章节识别、空行压缩、行首缩进、语音朗读、AI 阅读助手等功能。 | 397 |
| SwiftCrossUI | [moreSwift/swift-cross-ui](https://github.com/moreSwift/swift-cross-ui) | 桌面应用 | Swift | 2098 | 否 | 一套跨平台的 UI 组件，用来通过 Swift 语言，为各种桌面和手机系统，生成原生的图形界面应用。 | 423 |
| JadeAI | [LingyiChen-AI/JadeAI](https://github.com/LingyiChen-AI/JadeAI) | 桌面应用 | TypeScript | 2063 | 否 | 基于 Next.js 的智能简历生成器，支持拖拽编辑、实时 AI 优化、50 套专业模板打造简历。（已迁移至 LingyiChen-AI/JadeAI） | 386 |
| PecoFence | [DayuanJiang/PecoFence](https://github.com/DayuanJiang/PecoFence) | 桌面应用 | Rust | 2055 | 否 | 免费开源的 Windows 11 桌面图标管理工具，整理桌面上的程序快捷方式、文件和文件夹。 | 414 |
| Work Review | [wm94i/Work-Review](https://github.com/wm94i/Work-Review) | 桌面应用 | Rust | 1873 | 否 | 开源的 Win/Mac 桌面应用，在后台持续记录当天使用过的应用、访问过的网站等，便于整理成个人的工作轨迹。（已迁移至 wm94i/Work-Review） | 390 |
| TapMap | [olalie/tapmap](https://github.com/olalie/tapmap) | 桌面应用 | Python | 1834 | 否 | 跨平台的桌面软件，可视化显示当前电脑与什么位置进行网络通信。 | 425 |
| DeskGap | [wan9chi/DeskGap](https://github.com/wan9chi/DeskGap) | 桌面应用 | C++ | 1807 | 否 | 生成跨平台（Win & Mac）桌面应用的工具，类似 Electron，但是使用了系统内置的 WebView。（已归档；已迁移至 wan9chi/DeskGap） | 48 |
| fideo | [chenfan0/fideo-live-record](https://github.com/chenfan0/fideo-live-record) | 桌面应用 | TypeScript | 1799 | 否 | 一款跨平台桌面软件，用来录制直播间的内容，支持国内外主要的直播平台。 | 309 |
| AI 抠图 | [pangxiaobin/image-matting](https://github.com/pangxiaobin/image-matting) | 桌面应用 | Vue | 1764 | 否 | 基于 RMBG-1.4 模型的本地抠图的桌面软件。 | 314 |
| ChatGPT-Desktop | [Synaptrix/ChatGPT-Desktop](https://github.com/Synaptrix/ChatGPT-Desktop) | 桌面应用 | Vue | 1756 | 否 | 开源的跨平台 ChatGPT 桌面应用程序，使用 Tauri + Vue3 开发。（已归档；已迁移至 Synaptrix/ChatGPT-Desktop） | 248 |
| Window Sweaters for macOS | [saragordic/window-sweaters](https://github.com/saragordic/window-sweaters) | 桌面应用 | C | 1671 | 否 | 一个 Mac 应用，为常见应用的窗口穿上毛衣。 | 419 |
| SciterJS | [c-smile/sciter-js-sdk](https://github.com/c-smile/sciter-js-sdk) | 桌面应用 | Pawn | 1638 | 否 | 使用 HTML/CSS/JS 技术构建跨平台的桌面应用，类似于 Electron 的作用，但是它自己实现内核，比 Eletron 更简单，打包出来的程序也更小。详细介绍看这里。（已归档） | 130 |
| Google Drive 的桌面客户端 | [alexkim205/G-Desktop-Suite](https://github.com/alexkim205/G-Desktop-Suite) | 桌面应用 | JavaScript | 1613 | 否 | 非官方的，基于 Electron 的谷歌云盘的桌面客户端。（已迁移至 alexkim205/G-Desktop-Suite） | 108 |
| Deck | [yuzeguitarist/Deck](https://github.com/yuzeguitarist/Deck) | 桌面应用 | Swift | 1566 | 否 | macOS 剪贴板管理的开源桌面应用，特点是有 Touch ID 保护和端到端加密。 | 383 |
| Open CoreUI | [xxnuo/open-coreui](https://github.com/xxnuo/open-coreui) | 桌面应用 | Svelte | 1552 | 否 | 使用 Rust 语言重写的 Open WebUI，降低了内存和资源消耗，有服务器版和桌面版。 | 374 |
| KeyStats | [debugtheworldbot/keyStats](https://github.com/debugtheworldbot/keyStats) | 桌面应用 | Swift | 1536 | 否 | 开源的 macOS 小工具，对按键行为进行统计。 | 380 |
| WorkAny | [workany-ai/workany](https://github.com/workany-ai/workany) | 桌面应用 | TypeScript | 1526 | 否 | 开源的 AI Agent 桌面客户端，能够执行任务、操作文件，类似于 Claude Cowork。 | 383 |
| electron-playground | [tal-tech/electron-playground](https://github.com/tal-tech/electron-playground) | 桌面应用 | TypeScript | 1468 | 否 | 一个 Electron 的学习工具，内置了各种可演示的示例，并且提供了演练场，几乎所有的代码都可以即时运行查看效果。 | 138 |
| pear-rec | [027xiguapi/pear-rec](https://github.com/027xiguapi/pear-rec) | 桌面应用 | TypeScript | 1434 | 否 | 一个开源的 Electron 应用，可以截图、录屏、录音等。 | 275、294 |
| Kanmail | [Oxygem/Kanmail](https://github.com/Oxygem/Kanmail) | 桌面应用 | Go | 1400 | 否 | 一个桌面邮件客户端，以看板形式管理邮件。 | 105 |
| milkman | [warmuuh/milkman](https://github.com/warmuuh/milkman) | 桌面应用 | Java | 1393 | 否 | 一个类似 Postman 的 HTTP 请求/回应的调试工具，区别是它不是基于 Electron，而是基于 JavaFX。 | 72 |
| Amazing AI | [justjake/Gauss](https://github.com/justjake/Gauss) | 桌面应用 | Swift | 1340 | 否 | 著名程序员 Sindre Sorhus 的作品，将 AI 绘图引擎 Stable Diffusion 搬到了 Mac 电脑（只支持 M1/M2 CPU）。 这里另有一个类似的... | 237 |
| wormhole-gui | [Jacalz/rymdport](https://github.com/Jacalz/rymdport) | 桌面应用 | Go | 1262 | 否 | 一个桌面应用程序，可以在同一个局域网的各个机器之间，互相发送文件。（已迁移至 Jacalz/rymdport） | 152 |
| HiKid | [xiaochong/hi-kid](https://github.com/xiaochong/hi-kid) | 桌面应用 | TypeScript | 1256 | 否 | 帮助小朋友练习英语口语和听力的桌面应用，完全免费，目前仅支持 macOS。 | 394 |
| ElasticView | [1340691923/ElasticView](https://github.com/1340691923/ElasticView) | 桌面应用 | Go | 1234 | 否 | 一款 ElasticSearch 的桌面客户端，用来监控 ES 状态和操作。 | 242 |
| Mousai | [SeaDve/Mousai](https://github.com/SeaDve/Mousai) | 桌面应用 | Rust | 1227 | 否 | 一个开源的桌面软件，可以根据音乐，识别这是什么歌曲。 | 170 |
| Snitch | [aixisstudio/Wiretap](https://github.com/aixisstudio/Wiretap) | 桌面应用 | Python | 1207 | 否 | 开源的实时网络流量可视化工具，查看你的电脑建立的每一个连接，什么程序正在与谁通信。（已迁移至 aixisstudio/Wiretap） | 414 |
| LaTeXSnipper | [SakuraMathcraft/LaTeXSnipper](https://github.com/SakuraMathcraft/LaTeXSnipper) | 桌面应用 | Python | 1180 | 否 | 一个桌面的 LaTex 工作台，能够将手写的或截图的数学公式，转为 LaTex 代码，并提供 Office 插件。 | 403 |
| Whistle 客户端 | [avwo/whistle-client](https://github.com/avwo/whistle-client) | 桌面应用 | JavaScript | 1169 | 否 | 一个基于 Whistle (命令行版本) + Electron 的跨平台桌面程序，用来调试各种网络请求，查看流量细节。 | 265 |
| DocKit | [geek-fun/dockit](https://github.com/geek-fun/dockit) | 桌面应用 | TypeScript | 1154 | 否 | Elasticsearch/OpenSearch 的跨平台桌面客户端，集成了 OpenAI，可以用自然语言与数据库交互。 | 299 |
| Buzee | [gsidhu/buzee-tauri](https://github.com/gsidhu/buzee-tauri) | 桌面应用 | Svelte | 1147 | 否 | 一个桌面软件，提供本地文件的全文搜索（包括图片里面的文字），支持 Windows 和 Mac。 | 330 |
| Procexp-Mac | [microsoft/Procexp-Mac](https://github.com/microsoft/Procexp-Mac) | 桌面应用 | Swift | 1117 | 否 | 一个 macOS 桌面应用，可以查看每个进程的详细信息，相当于把 Process Explorer 移植到 Mac。 | 419 |
| Dataset Viewer | [stardustai/dataset-viewer](https://github.com/stardustai/dataset-viewer) | 桌面应用 | TypeScript | 1109 | 否 | 开源的桌面文件查看器，支持绝大部分常用格式，可以快速查看本地或云端的大文件和压缩包。 | 363 |
| 文颜 | [caol64/wenyan](https://github.com/caol64/wenyan) | 桌面应用 | Swift | 1107 | 否 | 一个 Mac 桌面软件，可以将 Markdown 文档转换成公众号、知乎、今日头条等格式。 | 317 |
| real-live | [parzulpan/livebox](https://github.com/parzulpan/livebox) | 桌面应用 | Java | 1059 | 否 | 一个开源的直播聚合收看平台。采用 Qt 作为前端框架，后端用到 Requests、MySQL、Redis技术等，目前支持在该平台收看 36 个视频直播、59 个高清电视频道和...（已迁移至 parzulpan/livebox） | 125 |
| PgManage | [commandprompt/audax-data-manager](https://github.com/commandprompt/audax-data-manager) | 桌面应用 | Python | 1035 | 否 | 一个跨平台的 Postgres 数据库的桌面客户端，提供图形界面。（已迁移至 commandprompt/audax-data-manager） | 323 |
| PicSharp | [AkiraBit/PicSharp](https://github.com/AkiraBit/PicSharp) | 桌面应用 | TypeScript | 1017 | 否 | 图片文件压缩的开源桌面软件，跨平台，底层使用 Rust 语言编写。 | 365 |
| Astrodon | [astrodon/astrodon](https://github.com/astrodon/astrodon) | 桌面应用 | TypeScript | 1016 | 否 | 一个使用 Deno 的跨平台桌面应用开发工具，类似于 Electron，但底层是移植到 JavaScript 环境的 Tauri 框架。 | 255 |
| ChangeMenuBarColor | [igorkulman/ChangeMenuBarColor](https://github.com/igorkulman/ChangeMenuBarColor) | 桌面应用 | Swift | 988 | 否 | 改变 macOS Big Sur 系统菜单栏颜色的一个小工具。 | 136 |
| Weblink | [99percentpeople/weblink](https://github.com/99percentpeople/weblink) | 桌面应用 | TypeScript | 936 | 否 | 开源的 Windows 远程桌面工具，通过浏览器共享远程桌面，并可远程控制鼠标和键盘，支持文件传输、剪贴板共享、聊天及语音视频通话。 | 417 |
| Lumina Note | [blueberrycongee/Lumina-Note](https://github.com/blueberrycongee/Lumina-Note) | 桌面应用 | TypeScript | 915 | 否 | 桌面端的笔记软件，支持 Windows 和 Mac，带有 AI 助手。（已归档） | 377 |
| Dawn Launcher | [fanchenio/DawnLauncher](https://github.com/fanchenio/DawnLauncher) | 桌面应用 | TypeScript | 907 | 否 | 一个开源的 Windows 快捷启动工具，分门别类管理桌面快捷方式。 | 318 |
| httpdbg | [cle-b/httpdbg](https://github.com/cle-b/httpdbg) | 桌面应用 | Python | 906 | 否 | 一个 Python 程序的桌面调试器，在类似浏览器控制台的环境里调试 HTTP 请求。 | 334 |
| WhisperSubTranslate | [Blue-B/Cueaxis](https://github.com/Blue-B/Cueaxis) | 桌面应用 | JavaScript | 890 | 否 | 开源的 Windows 桌面应用，根据视频的语音生成 SRT 字幕，并把字幕翻译成其他语言。它可以使用本地 Hy-MT2 模型，不需要 API key。（已迁移至 Blue-B/Cueaxis） | 402 |
| Aerial | [AerialWindows/Aerial](https://github.com/AerialWindows/Aerial) | 桌面应用 | JavaScript | 875 | 否 | Windows 屏幕保护程序，在屏保时自动播放 Apple TV 的屏保视频，非常漂亮。（已迁移至 AerialWindows/Aerial） | 154 |
| 无名大叔系统优化工具箱（3z9wOpt） | [3z9w/3z9wopt](https://github.com/3z9w/3z9wopt) | 桌面应用 | Go | 859 | 否 | 开源的 Windows 系统优化工具箱，包括清理垃圾、管理启动项与驱动等功能，技术栈是 Go + Wails v2 的桌面程序。 | 417 |
| BiliVideoDown | [kangpeiqin/bilivideo_down](https://github.com/kangpeiqin/bilivideo_down) | 桌面应用 | Dart | 856 | 否 | 一款基于 Flutter 的桌面端 B 站视频下载器，代码开源。 | 305 |
| SnippetStore | [ZeroX-DG/SnippetStore](https://github.com/ZeroX-DG/SnippetStore) | 桌面应用 | JavaScript | 849 | 否 | 一个管理代码片段的桌面 Electron 应用。（已归档） | 20 |
| openhare | [sjjian/openhare](https://github.com/sjjian/openhare) | 桌面应用 | Dart | 823 | 否 | 基于 Flutter 的跨平台桌面 SQL 查询工具，支持多种数据库，可以 AI 生成 SQL 查询和数据分析。 | 386 |
| videodownloader | [mayeaux/videodownloader](https://github.com/mayeaux/videodownloader) | 桌面应用 | JavaScript | 817 | 否 | 一个使用 Electron 制作的 Youtube-dl 的图形界面，可以下载包括 Youtube 在内的110个网站的视频。 | 67 |
| Octos | [underpig1/octos](https://github.com/underpig1/octos) | 桌面应用 | C++ | 786 | 否 | 一个开源的 Windows 桌面软件，用来创建和管理 HTML、CSS 和 JS 做的实时交互式壁纸。 | 271 |
| Zephyr | [Juwan-Hwang/Zephyr](https://github.com/Juwan-Hwang/Zephyr) | 桌面应用 | JavaScript | 760 | 否 | 开源的 Mihomo/Clash 跨平台桌面客户端。 | 397 |
| EasyPostman | [lakernote/easy-postman](https://github.com/lakernote/easy-postman) | 桌面应用 | Java | 757 | 否 | 用于 API 调试的跨平台桌面应用，对标 Postman + JMeter。（已迁移至 lakernote/easy-postman） | 382 |
| CheatReader | [yaoyao2mm/cheatreader](https://github.com/yaoyao2mm/cheatreader) | 桌面应用 | Dart | 715 | 否 | 一个跨平台的阅读软件，可以悬浮在桌面上，支持单行模式，适合想在工作流里“偷偷读书”的人。 | 389 |
| folder-explorer | [d2-projects/folder-explorer](https://github.com/d2-projects/folder-explorer) | 桌面应用 | CSS | 711 | 否 | 扫描一个目录，给出目录结构、文件大小等统计信息的桌面工具。 | 80 |
| Tomoru | [ACAne0320/Tomoru](https://github.com/ACAne0320/Tomoru) | 桌面应用 | Go | 695 | 否 | 跨平台桌面应用，捕获电脑或指定应用播放的声音，实时识别，并在屏幕上显示双语悬浮字幕。 | 420 |
| Jadesktop | [codesardine/jde](https://github.com/codesardine/jde) | 桌面应用 | JavaScript | 688 | 否 | 一个使用 HTML5、CSS、JavaScript 和 Python 开发 Linux 桌面应用的工具。对的，你不需要 Electron。（已归档；已迁移至 codesardine/jde） | 8 |
| REM | [liriliri/rem](https://github.com/liriliri/rem) | 桌面应用 | TypeScript | 665 | 否 | 基于 Rclone 的跨平台桌面 App，在一个窗口管理各种云存储的文件，实现文件互传。 | 356 |
| FreeReNamer | [cyhuajuan/FreeReNamer](https://github.com/cyhuajuan/FreeReNamer) | 桌面应用 | TypeScript | 663 | 否 | 开源的跨平台桌面软件，用来将文件批量重命名。 另有一个类似的照片重命名软件 Rename Photos。 | 301 |
| flutter_chatgpt | [bravekingzhang/flutter_chat_box](https://github.com/bravekingzhang/flutter_chat_box) | 桌面应用 | Dart | 651 | 否 | 一款开源的 ChatGPT 聊天客户端，基于 Flutter，支持手机和桌面所有平台。 | 257 |
| CodeTerminal | [xcodebuild/CodeTerminal](https://github.com/xcodebuild/CodeTerminal) | 桌面应用 | TypeScript | 651 | 否 | 从 VS Code 拆分出来的、独立的终端模拟器。（已归档） | 204 |
| Cyber API | [vicanso/cyberapi](https://github.com/vicanso/cyberapi) | 桌面应用 | Rust | 638 | 否 | 用于 API 调试的桌面客户端，使用 Rust + GPUI 构建，由于通过 GPU 直接绘制，没有了 Electron 的内存占用与卡顿。 | 419 |
| 网易云音乐上传助手 | [lulu-ls/cloud-uploader](https://github.com/lulu-ls/cloud-uploader) | 桌面应用 | JavaScript | 635 | 否 | 网易云音乐 Mac 端不知何故没有开放上传，作者做了个上传工具，基于 electron。 | 206 |
| CursorLens | [blueberrycongee/CursorLens](https://github.com/blueberrycongee/CursorLens) | 桌面应用 | TypeScript | 620 | 否 | 开源的录屏桌面应用，用于制作产品演示与讲解视频。（已归档） | 386 |
| Lyrimuse | [Yudaotor/lyrimuse](https://github.com/Yudaotor/lyrimuse) | 桌面应用 | Swift | 606 | 否 | macOS 桌面歌词工具，实时查找显示正在播放的歌曲的歌词。 | 413 |
| GammaRay | [RGAA-Software/GoDesk](https://github.com/RGAA-Software/GoDesk) | 桌面应用 | C++ | 602 | 否 | 一个开源工具，用来把手机和 PC 的桌面传到其他设备，支持远程桌面、视频采集等功能。（已迁移至 RGAA-Software/GoDesk） | 312 |
| Windows 11 Web | [PiyushSuthar/Windows-11-Web](https://github.com/PiyushSuthar/Windows-11-Web) | 桌面应用 | TypeScript | 599 | 否 | 这个开源项目使用 Preact，将 Windows 11 的桌面做成了 Web 页面。 | 183 |
| DarkModeBuddy | [insidegui/DarkModeBuddy](https://github.com/insidegui/DarkModeBuddy) | 桌面应用 | Swift | 587 | 否 | 一个 macOS 应用，自动根据外部光线的强弱，调整桌面为亮模式或暗模式。 | 151 |
| EasyDB | [shencangsheng/easydb_app](https://github.com/shencangsheng/easydb_app) | 桌面应用 | TypeScript | 584 | 否 | 跨平台的桌面应用，使用 SQL 查询数据文件，包括数据库、CSV、Excel、JSON 等。 | 376 |
| Diff Excel | [zbuzhi/diff-excel](https://github.com/zbuzhi/diff-excel) | 桌面应用 | Rust | 552 | 否 | 一个开源的桌面应用，用来比较两个 Excel 表格的差异，使用 Go 语言编写。 | 361 |
| AirStats | [byrencheema/airstats](https://github.com/byrencheema/airstats) | 桌面应用 | Swift | 544 | 否 | macOS 菜单栏上的系统监控器。 | 414 |
| MeetSpot | [calderbuild/MeetSpot](https://github.com/calderbuild/MeetSpot) | 桌面应用 | Python | 541 | 否 | 一个开源的 Web 地图应用，用户输入多个参与者的出发位置，它会推荐对大家距离合适的聚会场所（如咖啡馆、餐厅、图书馆等）。（已迁移至 calderbuild/MeetSpot） | 357 |
| AgentX | [sxhxliang/agent-studio](https://github.com/sxhxliang/agent-studio) | 桌面应用 | Rust | 515 | 否 | 使用 Rust 语言和 GPU 加速的原生 agent 桌面，大小只有 10M 左右，可以与多个 AI 代理交互、编辑代码、管理任务等。 | 384 |
| ezNTFS | [ixiehao/ezNTFS](https://github.com/ixiehao/ezNTFS) | 桌面应用 | Swift | 511 | 否 | 让 Mac 电脑读写 NTFS 格式的设备，免费开源。 | 423 |
| Arcmark | [Geek-1001/arcmark](https://github.com/Geek-1001/arcmark) | 桌面应用 | Swift | 501 | 否 | 一款开源的 macOS 桌面应用，用来管理浏览器书签，可以自动吸附在浏览器窗口的侧边。 | 386 |
| photoflare | [PhotoFlare/photoflare](https://github.com/PhotoFlare/photoflare) | 桌面应用 | C++ | 481 | 否 | 跨平台的图像编辑桌面软件，相对小巧简单。 | 127 |
| HealthTick | [lifedever/health-tick-release](https://github.com/lifedever/health-tick-release) | 桌面应用 | Swift | 475 | 否 | macOS 菜单栏久坐提醒工具。 | 389 |
| XDeck | [morishin/XDeck](https://github.com/morishin/XDeck) | 桌面应用 | Swift | 462 | 否 | macOS 系统的一个 Twitter 桌面客户端，代码开源。 | 317 |
| Milky Warp | [hugoattal/milky-warp](https://github.com/hugoattal/milky-warp) | 桌面应用 | Vue | 439 | 否 | 一个桌面程序，对任意桌面区域产生放大镜效果。 | 261 |
| AI CLI Complete Notify | [ZekerTop/ai-cli-complete-notify](https://github.com/ZekerTop/ai-cli-complete-notify) | 桌面应用 | JavaScript | 439 | 否 | 跨平台桌面应用，AI 命令行任务（Claude code/Codex/Gemini）完成后，发出任务完成提醒，支持各种渠道（飞书/钉钉/企微 Webhook、Telegram... | 390 |
| wallpaper-box | [wangrongding/wallpaper-box](https://github.com/wangrongding/wallpaper-box) | 桌面应用 | TypeScript | 429 | 否 | 一个基于 Electron 的桌面壁纸客户端，支持壁纸管理、动态壁纸、动态托盘图标等功能。 | 255 |
| TermCanvas | [blueberrycongee/termcanvas](https://github.com/blueberrycongee/termcanvas) | 桌面应用 | TypeScript | 422 | 否 | 开源桌面应用，所有终端铺在无限画布上，方便管理 AI 编程工具。 另有一个类似项目 OpenCove。（已归档） | 391 |
| Imagenie | [zhongweili/imagenie](https://github.com/zhongweili/imagenie) | 桌面应用 | Rust | 407 | 否 | 跨平台的桌面应用，使用 AI 在本地处理图片，比如人像修复、超分辨率放大、背景移除。 | 329 |
| GiliGili | [mengdehong/GiliGili](https://github.com/mengdehong/GiliGili) | 桌面应用 | Rust | 405 | 否 | Rust 和 GPUI 构建的第三方哔哩哔哩的跨平台桌面客户端，资源占用低。 | 424 |
| TextGO | [C5H12O5/TextGO](https://github.com/C5H12O5/TextGO) | 桌面应用 | Rust | 404 | 否 | 一个跨平台的桌面应用，可以指定统一的快捷键，各种应用都适用，并能根据选中的内容，执行不同的操作。 | 370 |
| Unforget | [computing-den/unforget](https://github.com/computing-den/unforget) | 桌面应用 | TypeScript | 396 | 否 | 一个开源的 Web 笔记应用，后端数据放在 Google Keep。 | 316 |
| 小幻助理 | [Richasy/Rodel.Agent](https://github.com/Richasy/Rodel.Agent) | 桌面应用 | C# | 396 | 否 | 一个开源的 Windows 桌面应用，可以接入各种 AI 模型，提供聊天、文生图、文本转语音、机器翻译。 | 306 |
| DroidDock | [rajivm1991/DroidDock](https://github.com/rajivm1991/DroidDock) | 桌面应用 | TypeScript | 392 | 否 | 一个 Mac 桌面应用，可以连接安卓手机，管理手机文件。 | 373 |
| 剪存 | [snsogbl/clip-save](https://github.com/snsogbl/clip-save) | 桌面应用 | Swift | 375 | 否 | 开源的桌面软件，用来保存剪贴板历史，支持 Windows/Mac。 | 375 |
| 灵卡面板 | [baby7/agile-tiles](https://github.com/baby7/agile-tiles) | 桌面应用 | Python | 335 | 否 | Windows 桌面应用，隐藏到侧边的面板，可以自定义卡片布局。 | 369 |
| Kite Desktop | [eryajf/kite-desktop](https://github.com/eryajf/kite-desktop) | 桌面应用 | TypeScript | 335 | 否 | 桌面端的 K8S 多集群管理工具。 | 394 |
| AnyDrag | [XueshiQiao/AnyDrag](https://github.com/XueshiQiao/AnyDrag) | 桌面应用 | Swift | 331 | 否 | 一款 macOS 小工具，不必按住标题栏，就能拖动、缩放、最大化、平铺窗口。 | 401 |
| liandi | [88250/liandi](https://github.com/88250/liandi) | 桌面应用 | 未知 | 329 | 否 | 一款国产的桌面 Markdown 笔记软件。（已归档） | 106 |
| Giant Log Viewer | [sunny-chung/giant-log-viewer](https://github.com/sunny-chung/giant-log-viewer) | 桌面应用 | Kotlin | 323 | 否 | 一个跨平台的桌面软件，轻松打开和查看极大体积的文件（可以到 TB 级）。 | 345 |
| Crossbow | [Richard-Zhang1019/Crossbow](https://github.com/Richard-Zhang1019/Crossbow) | 桌面应用 | Rust | 294 | 否 | 开源的代理桌面客户端，支持双内核一键切换。 | 418 |
| Penio | [game1024/Penio](https://github.com/game1024/Penio) | 桌面应用 | TypeScript | 278 | 否 | 跨平台的教学可视化桌面应用，让鼠标、键盘在屏幕可视化凸显出来。（已归档） | 386 |
| HeadOrbit | [Cogria-AI/HeadOrbit](https://github.com/Cogria-AI/HeadOrbit) | 桌面应用 | Swift | 270 | 否 | 通过 AirPods 内置的运动传感器，让耳机感应头部和颈部动作，从而实现点头、摇头、颈部移动来操作 Mac 电脑，不需要用到摄像头。 | 415 |
| Praises | [ElmTran/praises](https://github.com/ElmTran/praises) | 桌面应用 | TypeScript | 267 | 否 | 跨平台的文本转语音的桌面工具，支持调用多个 API，免费使用。 | 320 |
| AR-lab | [shadowcz007/AR-lab](https://github.com/shadowcz007/AR-lab) | 桌面应用 | Jupyter Notebook | 263 | 否 | 一个实验性桌面程序，使用百度飞轮和 Electron 实现的 AR 剪贴和复制。手机先对准某人，再对准电脑屏幕，即可把他/她复制粘贴到桌面程序里面！ | 151 |
| touchbar-systemmonitor | [spagnuolocarmine/touchbar-systemmonitor](https://github.com/spagnuolocarmine/touchbar-systemmonitor) | 桌面应用 | JavaScript | 263 | 否 | 一个 MacBook pro 笔记本的开源小工具，可以在 Touch Bar 显示系统状态。 | 161 |
| Mango Desk | [moyangzhan/mango-finder](https://github.com/moyangzhan/mango-finder) | 桌面应用 | Rust | 261 | 否 | 一个跨平台的桌面应用，使用自然语言进行本地文件搜索。（已迁移至 moyangzhan/mango-finder） | 382 |
| Keyden | [tasselx/Keyden](https://github.com/tasselx/Keyden) | 桌面应用 | Swift | 242 | 否 | macOS 菜单栏的开源 TOTP 双因素认证器，密钥加密存储在 macOS Keychain。 | 378 |
| SAMIST | [dibrale/samist](https://github.com/dibrale/samist) | 桌面应用 | Python | 227 | 否 | 一个 Python 桌面程序，为 Meta 公司的 AI 模型 SAM 提供了图形界面，可以提取照片里面的物体。 | 257 |
| bing_wallpaper | [xiqishow/bing_wallpaper](https://github.com/xiqishow/bing_wallpaper) | 桌面应用 | Shell | 215 | 否 | 微软的必应每天发布壁纸图片，这个脚本让 Mac 电脑定时随机从其中选择一张作为桌面。 | 243 |
| Git Agent | [adoin/git-Agent](https://github.com/adoin/git-Agent) | 桌面应用 | Rust | 205 | 否 | 开源的跨平台 Git 桌面客户端，将工作区、提交历史、差异审查、三方合并放在一个窗口，支持 AI 功能。 | 411 |
| 裘钟 | [oodzchen/rime-desktop](https://github.com/oodzchen/rime-desktop) | 桌面应用 | Rust | 198 | 否 | 跨平台的 Rime 输入法桌面配置工具，可视化管理 Rime 输入法。 | 422 |
| AnsiSaver | [lardissone/ansi-saver](https://github.com/lardissone/ansi-saver) | 桌面应用 | Swift | 196 | 否 | mac 电脑的屏保程序，用彩色的 Ansi 字符画作为屏保图案。 | 388 |
| Trace | [lxyeternal/Trace](https://github.com/lxyeternal/Trace) | 桌面应用 | Swift | 194 | 否 | 一个 macOS 菜单栏应用，自动记录你打开的应用、窗口、文件、网页，以及停留了多久，不需要手动计时。 | 421 |
| Voice Key | [BuildWithAIs/voicekey](https://github.com/BuildWithAIs/voicekey) | 桌面应用 | TypeScript | 189 | 否 | 开源的桌面端 AI 语音转文字的工具。 | 383 |
| Calligrapher.ai | [GirkovArpa/calligrapher-ai](https://github.com/GirkovArpa/calligrapher-ai) | 桌面应用 | CSS | 178 | 否 | 一个 Web 工具，自动生成英文字符串的手写动画，可以定制各种参数。还有桌面版下载。 | 172 |
| VIVY | [liriliri/vivy](https://github.com/liriliri/vivy) | 桌面应用 | TypeScript | 173 | 否 | 文生图模型 Stable Diffusion 的桌面客户端。 | 364 |
| Port Sentinel | [Sanjeever/port_sentinel](https://github.com/Sanjeever/port_sentinel) | 桌面应用 | Go | 167 | 否 | Windows 桌面应用，查看端口占用情况。 | 382 |
| MacVimSwitch | [makerjackie/macvimswitch](https://github.com/makerjackie/macvimswitch) | 桌面应用 | Swift | 155 | 否 | 开源的 Mac 电脑中英文输入法切换工具，可以定制切换键和生效的应用。（已迁移至 makerjackie/macvimswitch） | 336 |
| K8Z | [k8zdev/k8z](https://github.com/k8zdev/k8z) | 桌面应用 | Dart | 154 | 否 | 管理 Kubernetes 的开源工具，有手机客户端和桌面客户端。 | 296 |
| Alertivity | [nobbbbby/Alertivity](https://github.com/nobbbbby/Alertivity) | 桌面应用 | Swift | 151 | 否 | macOS 菜单栏的资源监控工具，监控 CPU、内存、磁盘、网络和进程活动。 | 379 |
| Lumo | [zhnd/lumo](https://github.com/zhnd/lumo) | 桌面应用 | TypeScript | 150 | 否 | 一个 Claude Code 的本地桌面工作台，查看成本、Token、会话和编码时段数据。 | 389 |
| IconEase | [JiuRanYa/IconEase](https://github.com/JiuRanYa/IconEase) | 桌面应用 | TypeScript | 149 | 否 | 开源的跨平台桌面应用，用来管理本地的图标文件。 | 328 |
| wincron | [ame-yu/wincron](https://github.com/ame-yu/wincron) | 桌面应用 | Vue | 147 | 否 | 开源的 Windows 桌面应用，用来设置和管理计划任务（cron）。 | 384 |
| Cozy Reader | [srsng/cozy-reader](https://github.com/srsng/cozy-reader) | 桌面应用 | TypeScript | 147 | 否 | 开源的 Epub 电子书的桌面阅读软件，跨平台，基于 Rust + tauri + Vue3。 | 317 |
| MacCopier | [DreamSaddle/MacCopier](https://github.com/DreamSaddle/MacCopier) | 桌面应用 | Swift | 145 | 否 | 这个 macOS 工具可以提取短信里面的验证码，自动复制到剪贴板，参考这篇教程。短信需要苹果手机设定转发到桌面电脑。 | 213 |
| Frostline | [Yvsleyen00941/Frostline](https://github.com/Yvsleyen00941/Frostline) | 桌面应用 | JavaScript | 141 | 否 | 一个 Mac/Win 应用，让桌面下雪，落在每个打开的窗口顶部，慢慢积厚；每隔一段时间，一辆红色的小铲车会开过来铲雪。 | 423 |
| GeoSketch | [Allen-Lofy/GeoSketch](https://github.com/Allen-Lofy/GeoSketch) | 桌面应用 | Swift | 135 | 否 | 一个开源的桌面软件，用来几何画板，绘制数学曲线。 | 425 |
| Oh My HuggingFace | [fzlzjerry/ohmyhf](https://github.com/fzlzjerry/ohmyhf) | 桌面应用 | TypeScript | 115 | 否 | 非官方的 Hugging Face 开源跨平台客户端，用来浏览和下载模型、数据集等。（已迁移至 fzlzjerry/ohmyhf） | 404 |
| Flux Monitor | [chentao1006/FluxMonitor](https://github.com/chentao1006/FluxMonitor) | 桌面应用 | HTML | 107 | 否 | Mac 电脑的系统监控、管理面板。 | 388 |
| BiliMusic | [voidning/bilibili_music](https://github.com/voidning/bilibili_music) | 桌面应用 | TypeScript | 106 | 否 | 一个 macOS 桌面程序，让用户播放 B 站收藏的音乐。（已迁移至 voidning/bilibili_music） | 334 |
| Pointer | [experdot/pointer](https://github.com/experdot/pointer) | 桌面应用 | TypeScript | 91 | 否 | 一个 AI 聊天的桌面客户端，可以使用文件夹管理聊天记录，支持全文搜索和交叉表分析。 | 356 |
| electron-async-storage | [YougLin-dev/electron-async-storage](https://github.com/YougLin-dev/electron-async-storage) | 桌面应用 | TypeScript | 86 | 否 | 专为 Electron 应用打造的高性能异步存储库。 | 368 |
| QueryBox | [zhnd/query-box](https://github.com/zhnd/query-box) | 桌面应用 | TypeScript | 76 | 否 | 跨平台的桌面端 GraphSQL 调试工具。 | 354 |
| RepoMirror | [wutongyuonce/RepoMirror](https://github.com/wutongyuonce/RepoMirror) | 桌面应用 | Rust | 69 | 否 | 一个 macOS 桌面应用，将 GitHub 仓库或其中的指定目录镜像同步至本地，不必检查几十个 GitHub 项目有没有更新。 | 406 |
| Bulchimbeon | [s3onghyun/bulchimbeon](https://github.com/s3onghyun/bulchimbeon) | 桌面应用 | Swift | 65 | 否 | 一个 macOS 开源软件，在 Claude Code、Codex 等 AI 编程代理工作时阻止 Mac 休眠，支持合盖保持唤醒、过热暂停、低电量退出。 | 415 |
| pdfpc-ts | [Master-Hash/pdfpc-ts](https://github.com/Master-Hash/pdfpc-ts) | 桌面应用 | TypeScript | 64 | 否 | 一个开源网站，用于幻灯片演示，特点是同时带有演示者视图，用于提词，类似于桌面应用 pdfpc。 | 375 |
| Claude Config Manager | [Daydayoneup/ccm](https://github.com/Daydayoneup/ccm) | 桌面应用 | Rust | 58 | 否 | macOS 的 Claude 资源（Skills、MCP、Agent）桌面管理工具，提供一个图形化的中央控制台。 | 390 |
| PMAtron | [MaskerPRC/pmatron](https://github.com/MaskerPRC/pmatron) | 桌面应用 | JavaScript | 58 | 否 | 将 phpMyAdmin 用 Electron 封装成跨平台桌面软件。 | 329 |
| DockTerm | [munvard/dockterm](https://github.com/munvard/dockterm) | 桌面应用 | TypeScript | 53 | 否 | 让 Claude Code 的权限请求从 Mac 刘海里弹出，方便让其在后台工作。 | 414 |
| Command-Cache | [SkrewEverything/Command-Cache](https://github.com/SkrewEverything/Command-Cache) | 桌面应用 | JavaScript | 50 | 否 | 一个桌面软件，可以搜索命令行的操作历史，只在 Mac 和 Linux 上可用。 | 40 |
| zerorgb | [sao-coding/zerorgb](https://github.com/sao-coding/zerorgb) | 桌面应用 | Rust | 49 | 否 | Windows 开源应用，控制 RGB 灯效、风扇曲线等硬件。 | 425 |
| 配置文件管理器 | [HeroIsUseless/configeditor](https://github.com/HeroIsUseless/configeditor) | 桌面应用 | TypeScript | 4 | 否 | 一个跨平台桌面应用，用来编辑本地和远程的各种配置文件，可以在编辑后，一键保存并重启对应的服务。 另有一个 macOS 的配置文件编辑器 Configs，它会自动扫描发现本地的... | 357 |
| keenwrite | [DaveJarvis/keenwrite](https://github.com/DaveJarvis/keenwrite) | 桌面应用 | 未知 | 未知 | 否 | 一个跨平台的 Markdown 桌面编辑器，基于 Java。最大特点是支持自定义语法。（仓库不可访问） | 126 |
| InvoiceFlowAI | [EthanYoQ/Invoice-Downloader](https://github.com/EthanYoQ/Invoice-Downloader) | 桌面应用 | 未知 | 未知 | 否 | 开源的电子发票整理与报销的桌面工具，连接用户自己的 QQ 或 163 邮箱，批量收集邮件中的发票，完成 OCR 识别、分类归档，并生成 Excel 汇总。（仓库不可访问） | 410 |
| MenuBarMijia | [jryang1997/MenuBarMijia](https://github.com/jryang1997/MenuBarMijia) | 桌面应用 | 未知 | 未知 | 否 | 在 Mac 菜单栏与 Win11 托盘里控制米家和 Home Assistant 设备。（仓库不可访问） | 417 |
| Librum | [Librum-Reader/Librum](https://github.com/Librum-Reader/Librum) | 桌面应用 | 未知 | 未知 | 否 | 一款开源的桌面软件，用来管理电子书。（仓库不可访问） | 306 |
| Lazyeat | [maplelost/lazyeat](https://github.com/maplelost/lazyeat) | 桌面应用 | 未知 | 0 | 否 | 开源的 Windows 桌面应用，手势控制电脑。 | 342 |
| Keyviz | [mulaRahul/keyviz](https://github.com/mulaRahul/keyviz) | 桌面应用 | 未知 | 未知 | 否 | 开源的 Windows 软件，在桌面上显示用户实时的按键。（仓库不可访问） | 301 |

## Web 应用

| 名称 | GitHub | 工具类型 | 开发语言 | star 数 | 是否纯前端 | 简介 | 来源期号 |
| --- | --- | --- | --- | ---: | --- | --- | --- |
| Archify | [tt-a1i/archify](https://github.com/tt-a1i/archify) | Web 应用 | JavaScript | 114038 | 待确认 | 一个 Skill 项目，将一段话、一个计划、一个代码仓库变成互动式网页流程图。 | 416 |
| Lobe Chat | [lobehub/lobehub](https://github.com/lobehub/lobehub) | Web 应用 | TypeScript | 86919 | 待确认 | 开源的 AI Chat 工具，支持几乎所有 AI 大模型。（已迁移至 lobehub/lobehub） | 327 |
| screenshot-to-code | [abi/screenshot-to-code](https://github.com/abi/screenshot-to-code) | Web 应用 | Python | 81936 | 待确认 | 一个开源的 Web 应用，用户上传一张网页截图，它会通过 OpenAI，给出该网页的 HTML/Tailwind/JS 代码实现。 | 278 |
| Postwoman | [hoppscotch/hoppscotch](https://github.com/hoppscotch/hoppscotch) | Web 应用 | TypeScript | 81213 | 待确认 | 一个在线 HTTP 请求调试工具，类似 Postman，不过是 Web 版。（已迁移至 hoppscotch/hoppscotch） | 77 |
| hoppscotch | [hoppscotch/hoppscotch](https://github.com/hoppscotch/hoppscotch) | Web 应用 | TypeScript | 81213 | 待确认 | 一个开源的 Postman 替代品，调试 HTTP 请求的在线工具。 | 132 |
| code-server | [coder/code-server](https://github.com/coder/code-server) | Web 应用 | TypeScript | 80139 | 待确认 | 开源的 VS Code 在线版，支持大部分 VS Code 插件 。（已迁移至 coder/code-server） | 52、53 |
| Docusaurus | [meta/docusaurus](https://github.com/meta/docusaurus) | Web 应用 | TypeScript | 67001 | 待确认 | Facebook 出品的 Markdown 静态文档网站的建站工具，前端使用 React 构建。（已迁移至 meta/docusaurus） | 64 |
| NocoDB | [nocodb/nocodb](https://github.com/nocodb/nocodb) | Web 应用 | TypeScript | 65830 | 否 | 这个 Web 软件可以将各种数据库，转为易于操作的智能电子表格，类似于 Airtable。 | 163 |
| Plane | [makeplane/plane](https://github.com/makeplane/plane) | Web 应用 | TypeScript | 64680 | 待确认 | 一个基于 Web 的开源项目管理工具，JIRA 的替代品。 | 271 |
| Penpot | [penpot/penpot](https://github.com/penpot/penpot) | Web 应用 | Clojure | 63762 | 待确认 | 一个基于 Web 的开源设计工具，Figma 的替代品。 | 312、399 |
| Typst | [typst/typst](https://github.com/typst/typst) | Web 应用 | Rust | 58080 | 待确认 | 一个在线排版系统，跟 LaTeX 类似，可以实时查看渲染效果，主要用于学术出版物，代码开源。 | 252 |
| cobalt | [imputnet/cobalt](https://github.com/imputnet/cobalt) | Web 应用 | Svelte | 48217 | 待确认 | 一个开源的视频下载网址，支持多个视频网站，包括 B 站、Youtube、instagram 和 Twitter。（已迁移至 imputnet/cobalt） | 302 |
| streamlit | [streamlit/streamlit](https://github.com/streamlit/streamlit) | Web 应用 | Python | 46970 | 待确认 | 一个机器学习工具，可以一边写脚本，一边自动生成模型的可视化运行结果。还可以生成网页控件，手动拖拉查看模型变化。 | 81 |
| Logseq | [logseq/logseq](https://github.com/logseq/logseq) | Web 应用 | Clojure | 46062 | 待确认 | 一个开源的在线笔记工具，具有强大的知识整理功能。特点是所有数据都储存在你的 GitHub 仓库里面，网站本身不保存用户数据。 | 135 |
| Outline | [outline/outline](https://github.com/outline/outline) | Web 应用 | TypeScript | 41684 | 待确认 | 一个开源的在线知识库软件，支持多人合作。 | 300 |
| Web-Check | [lissy93/web-check](https://github.com/lissy93/web-check) | Web 应用 | TypeScript | 35912 | 否 | 开源的网站分析工具, 可以分析网站的 IP 信息、SSL 链、DNS 记录、Cookie、域名信息、服务器位置、网站性能等，查看 Demo。 | 292 |
| Open Lovable | [firecrawl/open-lovable](https://github.com/firecrawl/open-lovable) | Web 应用 | TypeScript | 29117 | 待确认 | 一个开源的前端应用，使用自然语言生成网站 UI，类似于 V0/Lovable。（已迁移至 firecrawl/open-lovable） | 366 |
| Graphite | [GraphiteEditor/Graphite](https://github.com/GraphiteEditor/Graphite) | Web 应用 | Rust | 28372 | 待确认 | 一个矢量作图的 Web 应用，代码开源。 | 398 |
| Material for MkDocs | [squidfunk/mkdocs-material](https://github.com/squidfunk/mkdocs-material) | Web 应用 | Python | 27696 | 待确认 | 这个工具是 MkDocs 网站生成器的 Material Design 站点主题。 | 163 |
| Qwerty Learner | [RealKai42/qwerty-learner](https://github.com/RealKai42/qwerty-learner) | Web 应用 | TypeScript | 24320 | 待确认 | 一个通过单词的打字输入加强记忆的在线工具，可以选择词库。（已迁移至 RealKai42/qwerty-learner） | 146 |
| MaxKB | [1Panel-dev/MaxKB](https://github.com/1Panel-dev/MaxKB) | Web 应用 | Python | 23752 | 待确认 | 一款基于 LLM 大语言模型的知识库问答系统，可以无缝嵌入第三方网站，实现智能问答。 | 299 |
| SingleFile | [gildas-lormeau/SingleFile](https://github.com/gildas-lormeau/SingleFile) | Web 应用 | JavaScript | 23267 | 待确认 | 浏览器保存网页时，默认会生成一个 HTML 文件和一个文件夹。这个插件可以将网页的所有内容保存成单个 HTML 文件，把外部 JavaScript 和 CSS 文件变成页内脚... | 197 |
| NewsNow | [newsnext/newsnow](https://github.com/newsnext/newsnow) | Web 应用 | TypeScript | 22829 | 待确认 | 开源的新闻热榜网站。（已迁移至 newsnext/newsnow） | 322 |
| mdBook | [rust-lang/mdBook](https://github.com/rust-lang/mdBook) | Web 应用 | Rust | 22428 | 待确认 | GitBook 的 Rust 语言移植，可以将 markdown 源文件转成一个在线阅读网站。 | 151、266 |
| GPT Crawler | [BuilderIO/gpt-crawler](https://github.com/BuilderIO/gpt-crawler) | Web 应用 | TypeScript | 22406 | 待确认 | 这个工具将指定网站的内容，抓取成一个 JSON 文件，然后上传到 ChatGPT，从而生成该网站的聊天机器人，允许你跟该网站聊天。 | 404 |
| photo4you.win | [Zeyi-Lin/HivisionIDPhotos](https://github.com/Zeyi-Lin/HivisionIDPhotos) | Web 应用 | Python | 21955 | 待确认 | 免费在线证件照制作。 另外，有一个类似的开源项目 HivisionIDPhoto。 | 320 |
| lit-html | [lit/lit](https://github.com/lit/lit) | Web 应用 | TypeScript | 21945 | 待确认 | lit-html 是一个极其简单好用的网页模板渲染库，使用 ES6 语法，一共只有两个方法。它是谷歌的 Polymer 团队出品。（已迁移至 lit/lit） | 67 |
| eruda | [liriliri/eruda](https://github.com/liriliri/eruda) | Web 应用 | JavaScript | 21275 | 待确认 | 一个为手机浏览器加入控制台（console）的脚本库，可以用 Bookmarklet 注入外部网页。 | 105 |
| Upptime | [upptime/upptime](https://github.com/upptime/upptime) | Web 应用 | Markdown | 17241 | 待确认 | 一个开源的网站状态监视服务，它使用 GitHub Actions 每五分钟查询一次网站是否在线，每六个小时把响应时间提交到 Git 仓库，生成一个网站（上图），供用户监控网站状态。 | 220 |
| Luckysheet | [dream-num/Luckysheet](https://github.com/dream-num/Luckysheet) | Web 应用 | JavaScript | 16610 | 待确认 | 一个网页表格库，类似 Excel 的效果。（已归档；已迁移至 dream-num/Luckysheet） | 119 |
| best-resume-ever | [salomonelli/best-resume-ever](https://github.com/salomonelli/best-resume-ever) | Web 应用 | Vue | 16473 | 待确认 | 一个基于 Web 的简历模板，可以生成网页简历，然后用浏览器打印成 PDF 文件。 | 141 |
| Novel | [steven-tey/novel](https://github.com/steven-tey/novel) | Web 应用 | TypeScript | 16473 | 待确认 | 一个类似 notion 那样的“所见即所得”的网页编辑器，支持 AI 生成内容。 | 267 |
| Drawnix | [plait-board/drawnix](https://github.com/plait-board/drawnix) | Web 应用 | TypeScript | 15193 | 待确认 | 开源的在线白板工具，集成了思维导图、流程图、画笔。 | 343 |
| Pyodide | [pyodide/pyodide](https://github.com/pyodide/pyodide) | Web 应用 | Python | 14996 | 待确认 | 这个库是浏览器的 Python 运行时，通过 WebAssembly 脚本让网页运行 Python 代码，可以通过它加载一些人工智能或者科学计算的库。 | 160 |
| Filestash | [mickael-kerjean/filestash](https://github.com/mickael-kerjean/filestash) | Web 应用 | Go | 14993 | 待确认 | 一个网页版的文件管理器，支持 S3、FTP、WebDAV、Git、Mysql、Backblaze 等各种协议和云服务。 | 363 |
| Juice Shop | [juice-shop/juice-shop](https://github.com/juice-shop/juice-shop) | Web 应用 | TypeScript | 14878 | 待确认 | 一个用作安全训练的 Web 应用，里面包含了最常用的10种安全漏洞，供练习者破解。 | 257 |
| showdoc | [star7th/showdoc](https://github.com/star7th/showdoc) | Web 应用 | PHP | 12881 | 待确认 | 一个技术文档网站的服务端，适合展示团队的技术文档、API 文档。 | 95 |
| Pragmatic drag and drop | [atlassian/pragmatic-drag-and-drop](https://github.com/atlassian/pragmatic-drag-and-drop) | Web 应用 | TypeScript | 12811 | 待确认 | Atlassian 公司新发布的一款网页元素的拖拽库，Trello、Jira、Confluence 都在使用它。 | 337 |
| tui.calendar | [nhn/tui.calendar](https://github.com/nhn/tui.calendar) | Web 应用 | TypeScript | 12668 | 待确认 | 一个号称所有功能都包括的网页日历库。（已归档；已迁移至 nhn/tui.calendar） | 3 |
| DrissionPage | [g1879/DrissionPage](https://github.com/g1879/DrissionPage) | Web 应用 | Python | 12616 | 待确认 | 一个基于 Python 的网页自动化工具，可以编写脚本操作浏览器。 | 244 |
| PairDrop | [schlagmichdoch/PairDrop](https://github.com/schlagmichdoch/PairDrop) | Web 应用 | JavaScript | 12101 | 待确认 | 局域网传输文件的 Web 应用，代码开源，类似于 ShareDrop 和 LocalSend。 | 348 |
| 魔方简历 | [JOYCEQL/magic-resume](https://github.com/JOYCEQL/magic-resume) | Web 应用 | TypeScript | 11803 | 待确认 | 基于 Web 的在线简历编辑器，可以集成多种大模型 AI 能力。 | 387 |
| BunkerWeb | [bunkerity/bunkerweb](https://github.com/bunkerity/bunkerweb) | Web 应用 | Python | 11509 | 待确认 | 开源的 Web 应用防火墙（WAF），过滤网站的恶意请求。 | 425 |
| SpiderFlow | [ssssssss-team/spider-flow](https://github.com/ssssssss-team/spider-flow) | Web 应用 | Java | 11355 | 待确认 | 一个开源的爬虫平台，以图形化方式定义爬虫，不写代码即可完成抓取网页。 | 190 |
| spug | [openspug/spug](https://github.com/openspug/spug) | Web 应用 | JavaScript | 11145 | 否 | 一个适用于中小企业的轻量级服务器自动化运维管理平台，界面为中文。功能包含主机管理、主机批量执行、主机在线终端、应用发布部署、端口监控、报警等。后端为 Python，前端为 R... | 108 |
| uPlot | [leeoniya/uPlot](https://github.com/leeoniya/uPlot) | Web 应用 | JavaScript | 10771 | 待确认 | 一个 JS 的网页小型图表库，用于快速渲染超大型数据集，系统资源占用少。 | 106 |
| Piped | [TeamPiped/Piped](https://github.com/TeamPiped/Piped) | Web 应用 | Vue | 10353 | 待确认 | 一个开源的 Youtube 网页前端 UI。 | 293 |
| leonsans | [cmiscm/leonsans](https://github.com/cmiscm/leonsans) | Web 应用 | JavaScript | 10182 | 待确认 | 一款用 JavaScript 脚本绘制的英文字体，只要网页插入脚本，就能使用这个字体，即字体使用脚本画出来的，特别适合制作字体动画。 | 84 |
| PDFCraft | [PDFCraftTool/pdfcraft](https://github.com/PDFCraftTool/pdfcraft) | Web 应用 | TypeScript | 10044 | 是 | 纯浏览器的 PDF 开源工具集，目前有80多个工具。 | 380 |
| draw.io | [jgraph/drawio](https://github.com/jgraph/drawio) | Web 应用 | JavaScript | 10034 | 待确认 | 在线图表工具 draw.io 的源码。 | 86 |
| H5-Dooring | [MrXujiang/h5-Dooring](https://github.com/MrXujiang/h5-Dooring) | Web 应用 | JavaScript | 10014 | 待确认 | 一个可视化制作 H5 页面的在线工具。 | 132 |
| Gorse | [gorse-io/gorse](https://github.com/gorse-io/gorse) | Web 应用 | Go | 9970 | 待确认 | 开源的推荐引擎，会自动对数据进行训练，为每个用户生成推荐，方便接入各种在线服务。 | 387 |
| youtube-dl-gui | [jely2002/youtube-dl-gui](https://github.com/jely2002/youtube-dl-gui) | Web 应用 | Rust | 9948 | 待确认 | youtube-dl 的图形界面封装，支持多个视频网站的视频下载。 | 179 |
| star-history | [star-history/star-history](https://github.com/star-history/star-history) | Web 应用 | TypeScript | 9907 | 待确认 | 一个开源服务，帮助用户查看 GitHub 项目 star 数目的历史。它的网站可以免费使用，插件是收费的。（已迁移至 star-history/star-history） | 63 |
| FileBrowser Quantum | [gtsteffaniak/filebrowser](https://github.com/gtsteffaniak/filebrowser) | Web 应用 | Go | 9753 | 待确认 | 一个自搭建的、基于 Web 的文件管理器，参见介绍文章。 | 372 |
| Windows 11 in React | [blueedgetechno/win11React](https://github.com/blueedgetechno/win11React) | Web 应用 | JavaScript | 9643 | 否 | 该项目将 Windows 11 的桌面移植到网页上，使用 React 开发。（已归档；已迁移至 blueedgetechno/win11React） | 179 |
| PPTist | [pipipi-pikachu/PPTist](https://github.com/pipipi-pikachu/PPTist) | Web 应用 | Vue | 9564 | 待确认 | 一个 PPT 网页应用，还原了大部分 PowerPoint 常用功能，支持 PPT 的在线编辑、演示和导出。这里有 demo。 | 191 |
| Ladder | [everywall/ladder](https://github.com/everywall/ladder) | Web 应用 | Go | 9496 | 待确认 | 开源的网页抓取查看工具。用户输入网址，它会自动将网页抓取展示出来。（已迁移至 everywall/ladder） | 366 |
| RSS-Bridge | [RSS-Bridge/rss-bridge](https://github.com/RSS-Bridge/rss-bridge) | Web 应用 | PHP | 9425 | 待确认 | 一个开源的 Web 应用，用于为常见网站生成 RSS。 | 188 |
| CV 声音克隆工具 | [jianchang512/clone-voice](https://github.com/jianchang512/clone-voice) | Web 应用 | Python | 8953 | 待确认 | 该开源工具可以提取人类音色，将一段文字或另一个语音转成该音色的语音，相当于克隆了他人的声音。 支持中文、英文、日语、韩语4种语言，可在线从麦克风录制声音。（已归档） | 279 |
| Cap.js | [tiagozip/cap](https://github.com/tiagozip/cap) | Web 应用 | JavaScript | 8804 | 待确认 | 一个网页上的机器人识别工具，用作 CAPTCHA 方案，采用 SHA-256 工作量证明算法。（已迁移至 tiagozip/cap） | 352 |
| Xget | [xixu-me/xget](https://github.com/xixu-me/xget) | Web 应用 | JavaScript | 8227 | 待确认 | 基于边缘计算（如 Cloudflare Workers/Vercel/Netlify）的加速引擎，可以加速程序员网站的访问速度，比如将`github.com`域名替换成`xg... | 379 |
| chart.xkcd | [timqian/chart.xkcd](https://github.com/timqian/chart.xkcd) | Web 应用 | JavaScript | 7894 | 待确认 | 一个 XKCD 漫画风格的网页图表库。 | 75 |
| tui.image-editor | [nhn/tui.image-editor](https://github.com/nhn/tui.image-editor) | Web 应用 | JavaScript | 7658 | 待确认 | 开源的在线图像编辑器。（已归档；已迁移至 nhn/tui.image-editor） | 15 |
| OpenAuth | [anomalyco/openauth](https://github.com/anomalyco/openauth) | Web 应用 | TypeScript | 7487 | 待确认 | 网页登录的第三方认证的集成库。（已迁移至 anomalyco/openauth） | 330 |
| Supercookie | [jonasstrehle/supercookie](https://github.com/jonasstrehle/supercookie) | Web 应用 | HTML | 7403 | 待确认 | 越来越多的浏览器限制使用 Cookie，这个库演示了如何使用网页图标 Favicon 来追踪用户，效果惊人。 | 146 |
| Zensical | [zensical/zensical](https://github.com/zensical/zensical) | Web 应用 | Rust | 6502 | 待确认 | 静态文档网站生成器 Material for MkDocs 的作者，写的升级版，完全兼容 MkDocs，但是解决了它的很多痛点。 | 372 |
| Inpaint-web | [lxfater/inpaint-web](https://github.com/lxfater/inpaint-web) | Web 应用 | TypeScript | 6144 | 是 | 开源的图片修复和超分辨率工具, 纯浏览器端实现。 | 288 |
| AutoPiano | [AutoPiano/AutoPiano](https://github.com/AutoPiano/AutoPiano) | Web 应用 | JavaScript | 6036 | 待确认 | 自由钢琴，HTML5 技术开发的网页钢琴应用。可以自动演奏曲谱，同步显示琴键的位置。（已归档；已迁移至 AutoPiano/AutoPiano） | 52 |
| Scrollama.js | [russellsamora/scrollama](https://github.com/russellsamora/scrollama) | Web 应用 | HTML | 6020 | 待确认 | 一个网页滚动效果的封装库，基于 IntersectionObserver API。（已迁移至 russellsamora/scrollama） | 141 |
| countly-server | [Countly/countly-server](https://github.com/Countly/countly-server) | Web 应用 | JavaScript | 5925 | 否 | 一个开源的网站统计后端，带有 Web 界面，可以作为 Google Analytics 的替代。 | 42 |
| winXP | [ShizukuIchi/winXP](https://github.com/ShizukuIchi/winXP) | Web 应用 | JavaScript | 5881 | 待确认 | 该项目使用 React 做了一个跟 Windows XP 一模一样的网站。上图其实是一个网页。 | 132 |
| SvgPathEditor | [Yqnn/svg-path-editor](https://github.com/Yqnn/svg-path-editor) | Web 应用 | TypeScript | 5362 | 待确认 | 一个开源的 SVG 图形路径编辑的在线工具。 | 133 |
| 文件快传 | [MatrixSeven/file-transfer-go](https://github.com/MatrixSeven/file-transfer-go) | Web 应用 | TypeScript | 5235 | 待确认 | 开源的 P2P 文件传输的网页应用，基于 WebRTC。 | 363 |
| sketch-code | [ashnkumar/sketch-code](https://github.com/ashnkumar/sketch-code) | Web 应用 | Python | 5134 | 待确认 | 人工智能生成前端网页的工具，已经可用了。自动将手绘图，变成 HTML 网页。作者还写了一篇文章介绍原理。 | 44 |
| 迅排设计 | [palxiao/poster-design](https://github.com/palxiao/poster-design) | Web 应用 | Vue | 5088 | 待确认 | 开源的在线海报图片设计器。 | 263 |
| nginx-ui | [schenkd/nginx-ui](https://github.com/schenkd/nginx-ui) | Web 应用 | Python | 4459 | 待确认 | 一个在线生成 nginx 配置文件的开源工具，可以在浏览器里面编辑和提交 nginx 配置文件。 | 113 |
| Regex-Vis | [Bowen7/regex-vis](https://github.com/Bowen7/regex-vis) | Web 应用 | TypeScript | 4456 | 待确认 | 一个开源的正则表达式可视化编辑器。输入一个正则表达式，就能自动生成它的可视化图形，并能在网页上对每个节点进行编辑。 | 199 |
| Pages CMS | [hunvreus/pagescms](https://github.com/hunvreus/pagescms) | Web 应用 | TypeScript | 4412 | 待确认 | 一个静态网站的内容管理系统，在 Cloudflare Pages 托管你的网站，文章直接在网站上编辑，数据存放在 GitHub 仓库。（已迁移至 hunvreus/pagescms） | 337 |
| Revideo | [midrender/revideo](https://github.com/midrender/revideo) | Web 应用 | TypeScript | 4316 | 待确认 | 一个 React 的视频编辑组件，可以实时编辑内容，在网页上生成视频。（已迁移至 midrender/revideo） | 316 |
| Shiro | [Innei/Shiro](https://github.com/Innei/Shiro) | Web 应用 | TypeScript | 4247 | 待确认 | 一个极简主义的个人网站，作为 Mix Space 架设的站点的前端。 | 297 |
| sqlite-web | [coleifer/sqlite-web](https://github.com/coleifer/sqlite-web) | Web 应用 | Python | 4200 | 否 | 基于 Web 的 SQLite 数据库浏览器。 | 303 |
| 91化简 | [Hacker233/resume-design](https://github.com/Hacker233/resume-design) | Web 应用 | Vue | 4165 | 待确认 | 开源的简历制作网站。（已迁移至 Hacker233/resume-design） | 241 |
| UptimeFlare | [lyc8503/UptimeFlare](https://github.com/lyc8503/UptimeFlare) | Web 应用 | TypeScript | 3995 | 待确认 | 一个开源的服务，监控网站是否正常在线，基于 Cloudflare Worker。 | 319 |
| pattern.css | [bansal/pattern.css](https://github.com/bansal/pattern.css) | Web 应用 | HTML | 3921 | 待确认 | 一个纯 CSS 库，提供各种形状的背景图案。这里还有一个类似的网站。（已迁移至 bansal/pattern.css） | 104 |
| h5player for tampermonkey | [xxxily/h5player](https://github.com/xxxily/h5player) | Web 应用 | TypeScript | 3813 | 待确认 | 一个油猴脚本，为 H5 视频网站增强功能（多级播放速度、截图、画中画、调节亮度、饱和度、对比度等），支持各大主流视频网站。 | 286 |
| Vue Color Avatar | [Codennnn/vue-color-avatar](https://github.com/Codennnn/vue-color-avatar) | Web 应用 | Vue | 3762 | 是 | 一个纯前端的矢量风格头像生成网站，可以搭配不同的素材组件，生成自己的个性化头像，参见源码仓库。 | 216 |
| 中国亲戚关系计算器 | [mumuy/relationship](https://github.com/mumuy/relationship) | Web 应用 | JavaScript | 3748 | 待确认 | 一个开源的 Web 应用，用来查询亲戚称呼，已收录80054条亲戚关系。 | 239 |
| Smart Excalidraw | [liujuntao123/smart-excalidraw-next](https://github.com/liujuntao123/smart-excalidraw-next) | Web 应用 | JavaScript | 3551 | 待确认 | 手绘程序 Excalidraw 的 AI 版，使用自然语言让 AI 生成手绘风格的示意图，在线试用。 | 372 |
| miniPaint | [viliusle/miniPaint](https://github.com/viliusle/miniPaint) | Web 应用 | JavaScript | 3534 | 待确认 | 一个中文版在线绘图工具，基于英文的原始开源项目进行中文化。 | 280 |
| kodbox | [kalcaddle/kodbox](https://github.com/kalcaddle/kodbox) | Web 应用 | PHP | 3387 | 待确认 | 开源的网页文件管理器。 | 381 |
| qrframe | [zhengkyl/qrframe](https://github.com/zhengkyl/qrframe) | Web 应用 | TypeScript | 3381 | 待确认 | 一个定制二维码的网页工具，提供大量选项，代码开源。 | 333 |
| 在线简历生成器 | [visiky/resume](https://github.com/visiky/resume) | Web 应用 | TypeScript | 3249 | 待确认 | 一个开源的简历生成器，只要在自己的 GitHub 仓库存入数据文件，然后访问它提供的在线模板，就会自动生成个人简历。 | 190 |
| JSON For You | [loggerhead/json4u](https://github.com/loggerhead/json4u) | Web 应用 | TypeScript | 3217 | 待确认 | 开源的 JSON 数据的在线可视化、处理工具。 | 319 |
| mdwiki | [Dynalon/mdwiki](https://github.com/Dynalon/mdwiki) | Web 应用 | JavaScript | 3193 | 待确认 | 一个前端脚本，将 Markdown 文件自动转成静态网站。 | 24 |
| Phoenix | [phcode-dev/phoenix](https://github.com/phcode-dev/phoenix) | Web 应用 | JavaScript | 3033 | 待确认 | Adobe 公司开发过一个代码编辑器 Bracket，现在将其做成了 Web 版，重新命名为 Phoenix，可以当作线上 IDE 使用，源码开源。 | 224 |
| Notion Clone | [konstantinruge/notion-clone](https://github.com/konstantinruge/notion-clone) | Web 应用 | JavaScript | 2953 | 待确认 | 一个 Notion 的开源克隆，提供在线的笔记管理功能。（已迁移至 konstantinruge/notion-clone） | 136 |
| 浸入式学语言助手 | [xiao-zaiyi/illa-helper](https://github.com/xiao-zaiyi/illa-helper) | Web 应用 | TypeScript | 2920 | 待确认 | 开源的浏览器翻译插件，根据设定的外语水平，帮助在日常网页浏览中自然地学习外语。 | 354 |
| MoeMail | [beilunyang/moemail](https://github.com/beilunyang/moemail) | Web 应用 | TypeScript | 2861 | 待确认 | 基于 Next.js + Cloudflare 技术栈构建的临时邮箱服务，在线体验。 | 330 |
| Linen | [Linen-dev/linen.dev](https://github.com/Linen-dev/linen.dev) | Web 应用 | TypeScript | 2774 | 待确认 | 一个社区软件，目标是成为 Slack 和 Discord 的替代品，目前只有 Web 版。 | 237 |
| tl-rtc-file-tool | [tl-open-source/tl-rtc-file](https://github.com/tl-open-source/tl-rtc-file) | Web 应用 | JavaScript | 2607 | 待确认 | 一个 Web 应用，演示了基于 WebRTC 的各种媒体流传输功能，代码开源。（已迁移至 tl-open-source/tl-rtc-file） | 242 |
| CircuitJS1 | [pfalstad/circuitjs1](https://github.com/pfalstad/circuitjs1) | Web 应用 | TypeScript | 2524 | 待确认 | 网页电路模拟器，可以添加电子元件、导出电路、分享 URL 等等。 | 246 |
| strapdown | [arturadib/strapdown](https://github.com/arturadib/strapdown) | Web 应用 | JavaScript | 2455 | 待确认 | Markdown 文件直接部署成静态网站，不需要编译。 | 34 |
| EasyVoice | [cosin2077/easyVoice](https://github.com/cosin2077/easyVoice) | Web 应用 | TypeScript | 2440 | 待确认 | 开源的文本转语音工具，可以在线体验。 | 344 |
| GitNoter | [batnoter/batnoter](https://github.com/batnoter/batnoter) | Web 应用 | TypeScript | 2417 | 待确认 | 一个开源的 Web 笔记应用，用户的笔记保存在自己的 GitHub 仓库。（已迁移至 batnoter/batnoter） | 233 |
| Gmeek | [Meekdai/Gmeek](https://github.com/Meekdai/Gmeek) | Web 应用 | Python | 2384 | 待确认 | 超轻量级个人博客模板，将 GitHub 的 issue 转成博客网站。 | 280 |
| sqliteviz | [lana-k/sqliteviz](https://github.com/lana-k/sqliteviz) | Web 应用 | JavaScript | 2365 | 否 | 一个网页应用，可以在网页上可视化操作 SQLite 数据库。 | 161 |
| TinyEditor | [umpox/TinyEditor](https://github.com/umpox/TinyEditor) | Web 应用 | HTML | 2361 | 待确认 | 一个极小的只有400字节的网页代码编辑器，可以实时查看效果，类似 jsbin 和 jsFiddler，能够作为书签保存。 | 20 |
| 木及简历 | [hua1995116/react-resume-site](https://github.com/hua1995116/react-resume-site) | Web 应用 | TypeScript | 2340 | 待确认 | 编写简历的在线工具，与上一个软件类似，有多个模板可选择，源码见 GitHub。 | 159 |
| Kimu | [trykimu/videoeditor](https://github.com/trykimu/videoeditor) | Web 应用 | TypeScript | 2332 | 待确认 | 基于 Web 的视频编辑器，支持接入 AI，代码开源。（已迁移至 trykimu/videoeditor） | 361 |
| WR.DO | [oiov/wr.do](https://github.com/oiov/wr.do) | Web 应用 | TypeScript | 2299 | 待确认 | 一个开源的 Web 应用，通过 Cloudflare DNS API 进行操作，新建域名 wr.do 的子域名和短链接。 | 311、355 |
| TimeCat | [oct16/TimeCat](https://github.com/oct16/TimeCat) | Web 应用 | TypeScript | 2297 | 待确认 | 一个网页录屏器，可以将网页操作录制下来，像视频那样播放，但是生成的录像文件的体积远远小于传统视频。 | 113 |
| MathLive | [arnog/mathlive](https://github.com/arnog/mathlive) | Web 应用 | TypeScript | 2226 | 待确认 | 一个 Web 组件，用于在网页输入数学公式。 | 309 |
| WebWormhole | [saljam/webwormhole](https://github.com/saljam/webwormhole) | Web 应用 | Go | 2108 | 待确认 | 一个点对点的文件在线传输工具，利用 Webrtc 在两台电脑之间建立直接连接，代码开源。 | 107 |
| webp2jpg | [renzhezhilu/webp2jpg-online](https://github.com/renzhezhilu/webp2jpg-online) | Web 应用 | JavaScript | 2036 | 是 | 一个纯前端的在线图片格式转换工具，可以快速将图片转为另一种格式，并且提供多个参数可以调节。 | 114 |
| Mistral OCR | [simonw/tools](https://github.com/simonw/tools) | Web 应用 | HTML | 1960 | 待确认 | 上周，Mistral AI 发布了号称史上最强的 OCR 识别工具，具有公式和表格的识别能力，参见介绍文章。 网友 monsoonw 做了一个免费的试用网站。 著名程序员 S... | 341 |
| BOSS 直聘爬虫 | [eatmoreduck/boss-zhipin-scraper](https://github.com/eatmoreduck/boss-zhipin-scraper) | Web 应用 | Python | 1915 | 待确认 | 通过 Chrome CDP 协议，直接向已登录的网页注入脚本，抓取数据。 | 403 |
| ClipSketch AI | [RanFeng/clipsketch-ai](https://github.com/RanFeng/clipsketch-ai) | Web 应用 | TypeScript | 1901 | 待确认 | 一个开源的 Web 应用，通过 Gemini 模型，将小红书和 B 站视频转成手绘故事。 | 376 |
| 极简朋友圈 | [kingwrcy/moments](https://github.com/kingwrcy/moments) | Web 应用 | Go | 1888 | 待确认 | 一个仿照微信朋友圈 UI 的个人短博客网站，参见 Demo。 | 297 |
| GitHubPoster | [yihong0618/GitHubPoster](https://github.com/yihong0618/GitHubPoster) | Web 应用 | Python | 1865 | 待确认 | 这个工具可以将你在各种网站上的活动记录，生成 GitHub 方块热力图或 skyline 图。 | 162 |
| Pointless | [kkoomen/pointless](https://github.com/kkoomen/pointless) | Web 应用 | JavaScript | 1848 | 待确认 | 一个开源的网页画板，可以当作白板使用，效果不错。 | 213 |
| talkyard | [debiki/talkyard](https://github.com/debiki/talkyard) | Web 应用 | TypeScript | 1818 | 待确认 | 开源的论坛软件，还可以当作网站的留言系统。 | 124 |
| Gitstars | [cfour-hi/gitstars](https://github.com/cfour-hi/gitstars) | Web 应用 | JavaScript | 1801 | 待确认 | 一个开源的在线服务，用来管理你在 GitHub 打过星标的项目（收藏的项目）。 | 263、270 |
| FlyCut Caption | [x007xyz/flycut-caption](https://github.com/x007xyz/flycut-caption) | Web 应用 | TypeScript | 1790 | 待确认 | 一个基于 Web 的 AI 视频字幕编辑工具，可以视频语音自动转文本，生成字幕，试用 Demo。 | 367 |
| florilegium | [kevinraymond/florilegium](https://github.com/kevinraymond/florilegium) | Web 应用 | TeX | 1737 | 待确认 | LaTex 排版软件的插件，在页面空白处生成植物图案。 这个概念很棒，而且可以移植到网页。 | 418 |
| moovie.js | [BMSVieira/moovie.js](https://github.com/BMSVieira/moovie.js) | Web 应用 | JavaScript | 1694 | 待确认 | 一个 JavaScript 写的 HTML5 视频播放器，可以在网页上播放视频。特点是功能较全，支持外挂字幕文件。 | 152 |
| ElGrapho | [ericdrowell/ElGrapho](https://github.com/ericdrowell/ElGrapho) | Web 应用 | JavaScript | 1670 | 待确认 | 一个基于 WebGL 的浏览器数据可视化库，主要用于性能要求特别高的可视化图形。 | 57 |
| iPod.js | [tvillarete/ipod-classic-js](https://github.com/tvillarete/ipod-classic-js) | Web 应用 | TypeScript | 1654 | 待确认 | 一个 JS 应用程序，生成一个网页的音乐播放器，操作界面类似 iPod，可以链接用户的 Spotify 或 Apple Music 账户。 | 168 |
| 2025-blog-public | [YYsuni/2025-blog-public](https://github.com/YYsuni/2025-blog-public) | Web 应用 | TypeScript | 1649 | 待确认 | 一个基于 Next.js 的静态博客网站模版。 | 375 |
| Pacman 游戏复刻 | [mumuy/pacman](https://github.com/mumuy/pacman) | Web 应用 | JavaScript | 1648 | 待确认 | 开源的吃豆人游戏网页版复刻，试玩 Demo。 | 286 |
| 拆书 AI 总结工具 | [SSShooter/ebook-to-mindmap](https://github.com/SSShooter/ebook-to-mindmap) | Web 应用 | TypeScript | 1560 | 待确认 | 这个 Web 应用可以按章节拆分电子书（epub 和 pdf 格式），通过 AI 生成该章的文字总结和思维导图，需要用户提供大模型 API Key。 | 364 |
| Office App | [baotlake/office-website](https://github.com/baotlake/office-website) | Web 应用 | TypeScript | 1533 | 待确认 | 一个纯本地的 Office 网页应用，可以离线在网页创建/编辑 Word、Excel、PowerPoint 文件。 | 382 |
| vx.dev | [Yuyz0112/dewhale](https://github.com/Yuyz0112/dewhale) | Web 应用 | TypeScript | 1532 | 待确认 | Vercel 的 v0.dev 可以通过输入需求，直接生成网站。这里是它的一个开源仿制品，通过逆向工程进行模仿，详见介绍文章。（已迁移至 Yuyz0112/dewhale） | 285 |
| 中科大测速网站 | [bg6cq/speedtest](https://github.com/bg6cq/speedtest) | Web 应用 | HTML | 1509 | 待确认 | 检测你的网速，代码开源。 | 232 |
| 铜钟 | [enzeberg/tonzhon-music](https://github.com/enzeberg/tonzhon-music) | Web 应用 | JavaScript | 1495 | 待确认 | 一个主打“听歌”功能的 Web App，有丰富的音乐资源、简洁的 UI 和方便的交互，代码开源。 | 268 |
| 简历生成工具 | [Arman19941113/dnd-resume](https://github.com/Arman19941113/dnd-resume) | Web 应用 | TypeScript | 1414 | 待确认 | 简历生成的开源 Web 应用，通过拖拽和配置，自定义简历布局和内容。 | 333 |
| Dropflow | [chearon/dropflow](https://github.com/chearon/dropflow) | Web 应用 | TypeScript | 1413 | 否 | 一个独立实现的 CSS 引擎，不通过浏览器就能渲染 CSS 代码，适合用于后端渲染网页代码生成 PDF 或图像。 | 425 |
| SimonAKing-HomePage | [SimonAKing/HomePage](https://github.com/SimonAKing/HomePage) | Web 应用 | JavaScript | 1397 | 待确认 | 一个使用 WebGL 流体动画的个人网站模版。 | 347 |
| Gitmal | [antonmedv/gitmal](https://github.com/antonmedv/gitmal) | Web 应用 | Go | 1339 | 待确认 | 这个工具将 Git 仓库变成一个静态网站，网页内容就是文件、提交、代码高亮等。 | 376 |
| Cent | [glink25/Cent](https://github.com/glink25/Cent) | Web 应用 | TypeScript | 1311 | 待确认 | 开源的多人协作记账 Web 应用，数据保存在你的私人 GitHub 仓库。 | 370 |
| web-flash | [enilu/web-flash](https://github.com/enilu/web-flash) | Web 应用 | JavaScript | 1295 | 待确认 | 网站后台管理系统，基于 Spring Boot + Vue.js 搭建。 | 66 |
| hyperbuild | [wilsonzlin/minify-html](https://github.com/wilsonzlin/minify-html) | Web 应用 | Rust | 1185 | 待确认 | HTML 代码的最小化工具，可以精简网页源码的体积。Rust 语言写的，有 Node.js、Python、Java、Ruby 的移植。（已迁移至 wilsonzlin/minify-html） | 111 |
| wwwbasic | [google/wwwbasic](https://github.com/google/wwwbasic) | Web 应用 | JavaScript | 1150 | 待确认 | 一个可以在网页运行的 BASIC 语言实现。 | 25 |
| SnowAdmin | [imwangfan/SnowAdmin](https://github.com/imwangfan/SnowAdmin) | Web 应用 | Vue | 1064 | 待确认 | 基于 Vue + Vite 的网站管理后台模版。（已迁移至 imwangfan/SnowAdmin） | 346 |
| Ebook Reader | [ttu-ttu/ebook-reader](https://github.com/ttu-ttu/ebook-reader) | Web 应用 | Svelte | 1064 | 待确认 | 一个开源的网页阅读器，用来阅读 EPUB 电子书。 | 232 |
| ytmdl-web | [deepjyoti30/ytmdl-web-v2](https://github.com/deepjyoti30/ytmdl-web-v2) | Web 应用 | Vue | 1055 | 待确认 | 这个 Web 应用为从 Youtube 下载的歌曲音频文件，写入 iTunes、LastFM 等网站上的歌曲元数据。 | 149 |
| Debucsser | [lucagez/Debucsser](https://github.com/lucagez/Debucsser) | Web 应用 | JavaScript | 1004 | 待确认 | 一个用于 CSS 的调试库，鼠标悬浮的时候，网页会显示区块的 CSS 信息。 | 40 |
| MapPoster Online | [ianho7/maptoposter-online](https://github.com/ianho7/maptoposter-online) | Web 应用 | TypeScript | 995 | 待确认 | 开源 Web 应用，将城市地图变成海报。 | 396 |
| Link Lock | [jstrieb/link-lock](https://github.com/jstrieb/link-lock) | Web 应用 | JavaScript | 973 | 是 | 一个开源的网址加密服务，允许用户为任意 URL 设定密码。它的特点是纯静态网页实现，不需要后端服务器，采用 AES 加密算法。 | 108 |
| Darkwire.io | [darkwire/darkwire.io](https://github.com/darkwire/darkwire.io) | Web 应用 | JavaScript | 949 | 待确认 | Web 端的多人在线聊天室，特色是支持端到端加密。 | 145 |
| Texo | [alephpi/Texo](https://github.com/alephpi/Texo) | Web 应用 | Python | 926 | 待确认 | 开源的数学公式 OCR 引擎，通过前端加载模型，将数学公式的截图转成 LaTex 语法，在线试用。 | 372 |
| 生财有迹 | [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | Web 应用 | Svelte | 922 | 待确认 | 开源的 Web 应用，用于个人资产分析。 | 336 |
| Cutia | [msgbyte/cutia](https://github.com/msgbyte/cutia) | Web 应用 | TypeScript | 920 | 待确认 | 开源的网页视频编辑器，网页版的 CapCut 替代品，试用 Demo。 | 387 |
| Bibi | [satorumurmur/bibi](https://github.com/satorumurmur/bibi) | Web 应用 | JavaScript | 920 | 待确认 | 网页 Epub 阅读器，可以在网页上展示、阅读 Epub 书籍。 | 172 |
| kill-sticky | [t-mart/kill-sticky](https://github.com/t-mart/kill-sticky) | Web 应用 | JavaScript | 912 | 待确认 | 一个 Bookmarklet 书签脚本，用于消除网页上的粘性页眉或页脚。 | 153、244 |
| Never-Blink | [ByronHsu/Never-Blink](https://github.com/ByronHsu/Never-Blink) | Web 应用 | JavaScript | 903 | 待确认 | 一个开源游戏，浏览器随机选择另一个用户，双方通过摄像头出现在网页上，谁先眨眼谁就输。 | 66 |
| OneIMG | [byodian/oneimg](https://github.com/byodian/oneimg) | Web 应用 | TypeScript | 901 | 是 | 一个开源的、纯前端的文字转图片的网页应用。 | 320 |
| 订阅管理系统 | [huhusmang/Subscription-Management](https://github.com/huhusmang/Subscription-Management) | Web 应用 | TypeScript | 901 | 待确认 | 一个开源的 Web 应用，管理和追踪各种订阅服务的费用及续订，支持多币种。 | 358 |
| 酷监控 | [star7th/coolmonitor](https://github.com/star7th/coolmonitor) | Web 应用 | TypeScript | 876 | 否 | 开源的监控（网站/接口/HTTPS 证书）控制台，支持 Docker 一键部署。 | 347 |
| doctree | [sourcegraph/doctree](https://github.com/sourcegraph/doctree) | Web 应用 | Go | 875 | 待确认 | 这个软件能够解析任何语言的代码，提取出函数、类等语法单位，生成一个可搜索的 API 文档网站。（已归档） | 213 |
| @xata.io/screenshot | [xataio/screenshot](https://github.com/xataio/screenshot) | Web 应用 | TypeScript | 868 | 待确认 | 这个网页脚本可以生成当前页面的截图。 | 210 |
| reverie | [amitmerchant1990/reverie](https://github.com/amitmerchant1990/reverie) | Web 应用 | SCSS | 856 | 待确认 | 一个优雅的 Jekyll 静态网站主题。 | 67 |
| Scribe OCR | [scribeocr/scribeocr](https://github.com/scribeocr/scribeocr) | Web 应用 | JavaScript | 847 | 待确认 | 一个开源的 Web 应用，对图片和 PDF 文件进行 OCR（文字识别）。 | 368 |
| 封面生成器 | [eternityspring/article-tools](https://github.com/eternityspring/article-tools) | Web 应用 | HTML | 843 | 待确认 | 封面制作的网页工具。 | 401 |
| 紧急状况模板 | [maxboeck/emergency-site](https://github.com/maxboeck/emergency-site) | Web 应用 | JavaScript | 802 | 待确认 | 有时候，网站会突然无法访问，这时就需要提供一个临时的应急网址。这里有提供一个网站紧急状况的网页模板。 | 100 |
| 程序员做饭指南 | [LeeJim/HowToCookOnMiniprogram](https://github.com/LeeJim/HowToCookOnMiniprogram) | Web 应用 | JavaScript | 761 | 待确认 | 收集各种家常菜的菜谱，这是小程序版，另有 Web 版。 | 198 |
| Wolfcha | [oil-oil/wolfcha](https://github.com/oil-oil/wolfcha) | Web 应用 | TypeScript | 759 | 待确认 | 开源的网页游戏 AI 狼人杀，除了玩家自己，其他所有角色（女巫、猎人、守卫、狼人等）都由 AI 扮演。 | 382 |
| htmldocs | [htmldocs-js/htmldocs](https://github.com/htmldocs-js/htmldocs) | Web 应用 | TypeScript | 748 | 待确认 | 一个 React 组件，用来在网页中创建、编辑、预览 PDF 文档。 | 370 |
| EdgeSSH | [aozorae/EdgeSSH](https://github.com/aozorae/EdgeSSH) | Web 应用 | TypeScript | 720 | 待确认 | 基于 Cloudflare 的 VPS 虚拟主机管理平台，支持在网页上 SSH 登录管理你的各种 VPS 主机。 | 415 |
| Tkinter Helper | [iamxcd/tkinter-helper](https://github.com/iamxcd/tkinter-helper) | Web 应用 | Vue | 705 | 待确认 | tkinter 是 Python 自带的标准库，用来制作简单的图形界面，无须另行安装，支持跨平台运行。这个小工具是 tkinter 布局助手，仅需在网页上拖拽组件，就能制作出... | 212 |
| MiKaPo | [AmyangXYZ/reze-mipo](https://github.com/AmyangXYZ/reze-mipo) | Web 应用 | TypeScript | 702 | 是 | 一个纯前端的二次元动作捕捉方案，在网页上，从视频/图片/摄像头提取动作、表情来控制动画角色。（已迁移至 AmyangXYZ/reze-mipo） | 320 |
| EasyTransfer | [DevXDojo/EasyTransfer](https://github.com/DevXDojo/EasyTransfer) | Web 应用 | TypeScript | 690 | 待确认 | 开源的文件传输工具，匿名加密，只需访问网页，即可连接到其他设备，基于 webRTC 和 Vue.js，访问试用网址。（已迁移至 DevXDojo/EasyTransfer） | 329 |
| Steward | [solobat/Steward](https://github.com/solobat/Steward) | Web 应用 | TypeScript | 671 | 待确认 | 一个类似 Alfred 的浏览器内的命令起动器，支持 Chrome / Firefox 两种浏览器。 | 40 |
| 轻快图床 | [ischenliang/quickly-picture-bed](https://github.com/ischenliang/quickly-picture-bed) | Web 应用 | JavaScript | 670 | 待确认 | 一个基于 Web 的图床系统。 | 244 |
| Modern MD Editor | [xiaobox/mdeditor](https://github.com/xiaobox/mdeditor) | Web 应用 | JavaScript | 670 | 待确认 | 一个基于 Web 的 Markdown 编辑器，生成适配微信公众号/社交平台的可视化 HTML 代码。 另有一个使用 AI 生成的微信 Markdown 编辑器。 | 361 |
| Subdomain Center | [ARPSyndicate/puncia](https://github.com/ARPSyndicate/puncia) | Web 应用 | Python | 665 | 待确认 | 该网站可以查询一个域名有多少个子域名，点击查询框后，通过可以直接改地址栏的 URL 来查询。它的代码开源。 | 272 |
| DOCX Editor | [eigenpal/docx-editor](https://github.com/eigenpal/docx-editor) | Web 应用 | TypeScript | 656 | 待确认 | 开源的 docx 文件的网页编辑器，所见即所得。 | 398 |
| RMind | [Mongkii/RMind](https://github.com/Mongkii/RMind) | Web 应用 | JavaScript | 646 | 待确认 | 在线的思维导图工具，使用 React Hooks 与 flex 布局实现。 | 63 |
| ChatLLM-Web | [krisyangdev/ChatLLM-Web](https://github.com/krisyangdev/ChatLLM-Web) | Web 应用 | TypeScript | 642 | 待确认 | 开源的浏览器 LLM 模型，只要访问作者已经部署的网页，就能使用，所有数据都在本地训练。 注意，用户需要满足三个使用条件。 > - Chrome 113 以上浏览器。 > -...（已迁移至 krisyangdev/ChatLLM-Web） | 254 |
| FFmpeg Explorer | [antiboredom/ffmpeg-explorer](https://github.com/antiboredom/ffmpeg-explorer) | Web 应用 | Svelte | 641 | 待确认 | 通过可视化图形、生成 FFmpeg 命令的网页应用，代码开源。 | 397 |
| oproxy | [sauravrao637/oproxy](https://github.com/sauravrao637/oproxy) | Web 应用 | Rust | 630 | 待确认 | 一个开源的本地中间人代理，用来拦截本地流量，查看通信细节，有网页操作界面。 | 400 |
| WebCurl | [o8oo8o/WebCurl](https://github.com/o8oo8o/WebCurl) | Web 应用 | HTML | 616 | 待确认 | 网页版 API 调试工具，Postman 的简易替代品，前端只有一个 HTML 文件。 | 357 |
| Sorted CSS Colors | [scriptype/sorted-colors](https://github.com/scriptype/sorted-colors) | Web 应用 | JavaScript | 613 | 待确认 | CSS 标准一共列出了148种有名称的颜色，这个在线工具用来在它们当中找到合适的颜色。你在色轴上面确定一个基色，相近的颜色就会按照从浅到深的顺序列出。 | 153 |
| mini-img-editor | [xdadda/mini-photo-editor](https://github.com/xdadda/mini-photo-editor) | Web 应用 | JavaScript | 602 | 待确认 | 一个使用 WebGL 的在线图片编辑器，作为原型演示，界面非常简洁。 | 413 |
| Pictode | [JessYan0913/pictode](https://github.com/JessYan0913/pictode) | Web 应用 | TypeScript | 594 | 待确认 | 一个开源的网页绘图编辑器。 | 274 |
| CAPTCHA-automatic-recognition | [anghunk/UserScript](https://github.com/anghunk/UserScript) | Web 应用 | Vue | 577 | 待确认 | 一个油猴脚本，通过 AI 自动识别填充网页验证码。（已迁移至 anghunk/UserScript） | 355 |
| static.wiki | [segfall/static-wiki](https://github.com/segfall/static-wiki) | Web 应用 | JavaScript | 571 | 否 | 维基百科的静态化工具，将维基百科变成一个只读的离线静态网站。 它将所有条目导入一个 SQLite 数据库，然后实现一个前端的查询展示页面。注意，它的查询是 SQLite 的静... | 172 |
| Schemio | [ishubin/schemio](https://github.com/ishubin/schemio) | Web 应用 | JavaScript | 565 | 待确认 | 基于 Web 的示意图可视化编辑器。 | 330 |
| UPage | [halo-dev/upage](https://github.com/halo-dev/upage) | Web 应用 | TypeScript | 558 | 待确认 | 基于大模型的可视化网页构建平台，Lovable 的开源替代。 | 373 |
| devfolio | [mmacneil/devfolio](https://github.com/mmacneil/devfolio) | Web 应用 | JavaScript | 558 | 待确认 | 一个个人简历网站的建站模板。 | 76 |
| LunarLink | [tahitimoon/LunarLink](https://github.com/tahitimoon/LunarLink) | Web 应用 | Python | 541 | 待确认 | 一个基于 Web 的接口自动化测试平台，可以快速编写和运行接口自动化测试用例。 | 295 |
| video-ai-talking | [yizhi-chengzi/video-ai-talking](https://github.com/yizhi-chengzi/video-ai-talking) | Web 应用 | TypeScript | 538 | 待确认 | 一个开源 Web 应用，输入文案，生成真人口播视频。 | 411 |
| PocketMocker | [tianchangNorth/pocket-mocker](https://github.com/tianchangNorth/pocket-mocker) | Web 应用 | TypeScript | 525 | 待确认 | 一个网页前端的 Mock 库，通过网页中拦截 fetch 和 XMLHttpRequest 来 Mock 数据，带有可视化控制台。 | 376 |
| 3D 魔方 | [pengfeiw/rubiks-cube](https://github.com/pengfeiw/rubiks-cube) | Web 应用 | TypeScript | 523 | 待确认 | 使用 three.js 的一个小项目，网页实现任意阶的魔方游戏，可以试玩 Demo。 | 199 |
| 一起听播客 | [yenche123/podcast-together](https://github.com/yenche123/podcast-together) | Web 应用 | TypeScript | 516 | 待确认 | 一个开源网站，支持多人一起听播客，支持小宇宙和 Apple Podcast 中国区播客。 | 220 |
| R2 Web | [vikiboss/r2-web](https://github.com/vikiboss/r2-web) | Web 应用 | JavaScript | 513 | 待确认 | 文件存储服务 Cloudflare R2 的 Web 客户端，可以上传/管理文件。 | 387 |
| Assembler Simulator | [exuanbo/assembler-simulator](https://github.com/exuanbo/assembler-simulator) | Web 应用 | TypeScript | 510 | 待确认 | 一个网页应用，提供了8位 CPU 模拟器，可以用来学习 x86 架构的原理。 | 205 |
| widget-qrcode | [mumuy/widget-qrcode](https://github.com/mumuy/widget-qrcode) | Web 应用 | JavaScript | 509 | 待确认 | 一个网页二维码的 web component 组件，支持自定义二维码风格模板、前景、背景、logo等。 | 302 |
| Building Sunlight Simulator | [SeanWong17/building-sunlight-simulator](https://github.com/SeanWong17/building-sunlight-simulator) | Web 应用 | JavaScript | 500 | 待确认 | 基于 Web 的楼盘采光 3D 日照模拟工具，帮助购房者评估小区采光。 | 382 |
| VibeVoiceFusion | [zhao-kun/VibeVoiceFusion](https://github.com/zhao-kun/VibeVoiceFusion) | Web 应用 | Python | 500 | 待确认 | 一个开源 Web 应用，生成多说话人的合成语音，具备声音克隆功能。 | 372 |
| blog-cells | [rameshvarun/blog-cells](https://github.com/rameshvarun/blog-cells) | Web 应用 | TypeScript | 499 | 待确认 | 这个工具可以在网页插入互动式区块，用来展示和执行 JavaScript 代码，类似于 Jupyter。 | 295 |
| Reze Studio | [AmyangXYZ/reze-studio](https://github.com/AmyangXYZ/reze-studio) | Web 应用 | TypeScript | 486 | 待确认 | 开源的动画曲线编辑网站。 | 392 |
| Gridea Pro | [Gridea-Pro/gridea-pro](https://github.com/Gridea-Pro/gridea-pro) | Web 应用 | Go | 480 | 否 | 桌面静态博客写作客户端，不用设置服务器，零门槛建立自己的静态博客网站。 | 393 |
| EchoShare | [echoshare/echoshare](https://github.com/echoshare/echoshare) | Web 应用 | Vue | 477 | 待确认 | 开源的基于 WebRTC 的在线屏幕共享工具，允许与他人共享屏幕、摄像头和音频。 | 342 |
| AirScan-QR | [topcss/AirScan-QR](https://github.com/topcss/AirScan-QR) | Web 应用 | HTML | 477 | 待确认 | 一个开源网页应用，通过动态二维码发送/接收文件。 | 382 |
| MarioHTML | [nbarkhina/MarioHTML](https://github.com/nbarkhina/MarioHTML) | Web 应用 | TypeScript | 473 | 待确认 | TypeScript 写的马里奥网页游戏。 | 79 |
| gpu-kill | [treadiehq/gpu-kill](https://github.com/treadiehq/gpu-kill) | Web 应用 | Rust | 466 | 待确认 | 显示 GPU 运行信息的一个工具，自带 Web 管理面板，支持 Nvidia/AMD/Intel/Apple 各种品牌。 另有一个在线 GPU 性能测试网站 Volume S...（已迁移至 treadiehq/gpu-kill） | 367 |
| Page Replica | [Page-Replica/page-replica](https://github.com/Page-Replica/page-replica) | Web 应用 | JavaScript | 462 | 待确认 | 这个开源工具用来架设一个缓存网站，可以抓取其他网站和网页，建立一个缓存版本，通过它来中介访问。（已迁移至 Page-Replica/page-replica） | 310 |
| pure-genealogy | [yunfengsa/pure-genealogy](https://github.com/yunfengsa/pure-genealogy) | Web 应用 | TypeScript | 435 | 待确认 | 开源的网页族谱工具，用来生成家族族谱，基于 Next.js + Supabase。 | 382 |
| resumd | [timqian/resumd](https://github.com/timqian/resumd) | Web 应用 | JavaScript | 433 | 待确认 | 一个在线的简历编辑器，可以分享给他人一个可编辑的简历，也可以导出 PDF。 | 88 |
| browsertunnel | [veggiedefender/browsertunnel](https://github.com/veggiedefender/browsertunnel) | Web 应用 | Go | 422 | 否 | 这个软件可以将用户信息，通过网页的 DNS 请求传回服务器。注意，不是 HTTP 请求，而是使用查询域名的 DNS 请求夹带额外信息。这种监视用户的方法，很难发现，也很难阻止。 | 251 |
| 小米笔记备份助手 | [idootop/mi-note-export](https://github.com/idootop/mi-note-export) | Web 应用 | TypeScript | 412 | 待确认 | 一键备份小米笔记（包含图片、录音等文件），并可以将其变为个人博客网站。 | 369 |
| RMBG | [zhbhun/rmbg](https://github.com/zhbhun/rmbg) | Web 应用 | TypeScript | 399 | 待确认 | 一款开源工具，使用 AI 去除图像背景。 这里还有一个类似网站“未道帮 AI 抠图”。 | 298 |
| Imgae matting | [ihmily/image-matting](https://github.com/ihmily/image-matting) | Web 应用 | Python | 395 | 否 | 基于开源模型的在线抠图，支持人像和物体抠图，可以 docker 运行 ，无需 GPU。 | 287 |
| TL-RTC-APP | [tl-open-source/tl-rtc-app](https://github.com/tl-open-source/tl-rtc-app) | Web 应用 | JavaScript | 389 | 待确认 | 开源的 Web 即时通信系统，基于 webrtc。 | 351 |
| Kamera | [VoidLumi/kamera](https://github.com/VoidLumi/kamera) | Web 应用 | Vue | 382 | 否 | 一个开源的照片展示网站，点击可以查看 EXIF 信息，支持 Docker 一键部署。（已迁移至 VoidLumi/kamera） | 287 |
| 加水印 | [pdmaker/watermark-master](https://github.com/pdmaker/watermark-master) | Web 应用 | HTML | 379 | 是 | 图片加水印的网页工具，纯前端应用，不需要服务器，代码开源。 | 322 |
| wxlogin | [liyaodev/wxlogin](https://github.com/liyaodev/wxlogin) | Web 应用 | TypeScript | 370 | 待确认 | 一个基于 Next.js 的开源应用，基于微信公众号的网站登录，用户通过公众号获取验证码，从而在网页端登录。 | 343 |
| Auto-i18n | [linyuxuanlin/Auto-i18n](https://github.com/linyuxuanlin/Auto-i18n) | Web 应用 | Python | 368 | 待确认 | 它使用 GitHub Actions 和 ChatGPT，将仓库里面的 Markdown 文件翻译成其他语言，适合制作网站的国际化版本。 | 274 |
| 锤子便签 | [zhaoolee/notes](https://github.com/zhaoolee/notes) | Web 应用 | TypeScript | 361 | 待确认 | 开源的网页版锤子便签，可以作为 Skill 调用。 | 389 |
| 悟空图片转 SVG 工具 | [goku-open/goku-image-to-svg-tool](https://github.com/goku-open/goku-image-to-svg-tool) | Web 应用 | Python | 359 | 待确认 | 开源的各种图像转 SVG 矢量图的网页工具。 | 409 |
| Redbean in Docker | [kissgyorgy/redbean-docker](https://github.com/kissgyorgy/redbean-docker) | Web 应用 | just | 352 | 否 | 一个 Docker 镜像，用作静态文件服务器，只有 500KB。你在它的基础上，把静态文件拷贝进去，做成新的 Docker 镜像，就等于有了单个可执行的网站文件。 | 239 |
| EasyEditor | [Easy-Editor/EasyEditor](https://github.com/Easy-Editor/EasyEditor) | Web 应用 | TypeScript | 347 | 待确认 | 开源的低代码引擎，用于可视化搭建 Web 应用。 | 347 |
| Remind | [rick-yo/remind](https://github.com/rick-yo/remind) | Web 应用 | TypeScript | 344 | 待确认 | 一个简单的网页版思维脑图实现，可以用在自己项目里面。（已归档；已迁移至 rick-yo/remind） | 198 |
| Read Bridge | [WindChimeEcho/read-bridge](https://github.com/WindChimeEcho/read-bridge) | Web 应用 | TypeScript | 340 | 待确认 | AI 驱动的 epub 阅读助手，通过 AI 分析书里的句子，在线试用。 | 351 |
| Tablane | [Tablane/tablane](https://github.com/Tablane/tablane) | Web 应用 | JavaScript | 339 | 待确认 | 一个开源的 Web 软件，用来进行任务管理。它实际上是一个列表管理软件，任何可以表示成列表的东西，都可以用它管理。 | 264 |
| markdown-css-smartisan | [nihaojob/markdown-css-smartisan](https://github.com/nihaojob/markdown-css-smartisan) | Web 应用 | HTML | 335 | 待确认 | 一个锤子便签风格的网页主题，输入 Markdown 自动生成页面。 | 167 |
| Favicon.im | [seadfeng/favicon-downloader](https://github.com/seadfeng/favicon-downloader) | Web 应用 | TypeScript | 335 | 待确认 | 用于下载或在网页中插入其他网站的 Favicon 图片，可以放大显示。 另有类似网站 Favicon Downloader，代码开源。 | 314 |
| Readdig | [readdig/readdig](https://github.com/readdig/readdig) | Web 应用 | JavaScript | 332 | 待确认 | 开源 RSS 阅读和 Podcasts 播放网站。 | 374 |
| Vue Skia | [rustq/vue-skia](https://github.com/rustq/vue-skia) | Web 应用 | Rust | 325 | 待确认 | 一个基于 Skia 的 2D 网页图形渲染库，底层使用 Rust 语言实现，前端使用 Vue 语言。你可以把它看作 SVG 的替代方案。 | 260 |
| 玉桃文飨轩 | [nicejade/markdown2png](https://github.com/nicejade/markdown2png) | Web 应用 | Vue | 318 | 待确认 | 一款开源网页应用，将 Markdown 文本转成图片。 | 376 |
| DocSolver | [ai-hermes/doc-solver](https://github.com/ai-hermes/doc-solver) | Web 应用 | TypeScript | 312 | 待确认 | 一个跟 PDF 文件聊天网站，代码开源。 | 303 |
| IMaker 创客 | [slince-zero/IMaker](https://github.com/slince-zero/IMaker) | Web 应用 | TypeScript | 306 | 待确认 | 一款开源的封面设计工具，基于 JS 的 Web 应用，有试用 Demo。 | 299 |
| DatasetLoom | [599yongyang/DatasetLoom](https://github.com/599yongyang/DatasetLoom) | Web 应用 | TypeScript | 303 | 待确认 | 开源的 Web 应用，为多模态大模型构建训练数据。 | 373 |
| React 组件的 AI 生成器 | [bravekingzhang/gpt-frontend-code-gen](https://github.com/bravekingzhang/gpt-frontend-code-gen) | Web 应用 | JavaScript | 299 | 待确认 | 一个开源的 Web 应用，通过 AI 快速生成 React 组件，用于预览前端效果。 | 306 |
| 字体裁剪工具 | [2234839/web-font](https://github.com/2234839/web-font) | Web 应用 | TypeScript | 296 | 待确认 | 中文的字体文件都非常大，网页全部加载不现实。这个工具可以从字体里面，选取网页需要的字符，生成新的字体文件。 | 100 |
| PoPo | [AmyangXYZ/PoPo](https://github.com/AmyangXYZ/PoPo) | Web 应用 | TypeScript | 294 | 待确认 | 一个很有意思的开源应用，使用自然语言发出指令（“弯腰”、“大笑”等等），控制网页上的 3D 模型人，在线试用。 | 357 |
| dgit | [littledivy/durable-git](https://github.com/littledivy/durable-git) | Web 应用 | TypeScript | 282 | 待确认 | 为个人的 Git 仓库添加网页界面。（已迁移至 littledivy/durable-git） | 409 |
| BoopFace | [CX-ArtLab/BoopFace](https://github.com/CX-ArtLab/BoopFace) | Web 应用 | JavaScript | 280 | 待确认 | 一个 Web 组件，可以在网页插入 SVG 机器人脸组件，适用于 AI 聊天机器人和 Agent 界面，提供18种表情和互动。 | 419 |
| react-darkreader | [turkyden/react-darkreader](https://github.com/turkyden/react-darkreader) | Web 应用 | TypeScript | 278 | 待确认 | 一个 React 组件，允许网站在暗模式和亮模式之间切换。 | 146 |
| AI 小镇 | [convex/ai-town](https://github.com/convex/ai-town) | Web 应用 | TypeScript | 272 | 待确认 | 一个开源的网页游戏，人物都是 AI 驱动的，用户加入这个虚拟小镇，就可以跟这些角色互动。（已迁移至 convex/ai-town） | 270 |
| resume-json-pdf | [RylanBot/resume-json-pdf](https://github.com/RylanBot/resume-json-pdf) | Web 应用 | TypeScript | 270 | 待确认 | 通过 JSON 文件，在线生成 PDF 简历。 这里还有一个类似的工具 Faultier-CV，通过 Markdown 格式编写简历，并能实时预览。 | 285 |
| 在线 Excel 协同编辑器 | [nusr/excel](https://github.com/nusr/excel) | Web 应用 | TypeScript | 269 | 待确认 | 一个开源的类 Excel 电子表格网页应用，支持多人协同编辑。 | 331 |
| progressive-image-element | [andreruffert/progressive-image-element](https://github.com/andreruffert/progressive-image-element) | Web 应用 | HTML | 268 | 待确认 | 一个 HTML 的自定义元素（custom element），可以懒加载网页图片。这个元素的代码非常简单，可以作为学习自定义元素的写法范例。 | 101 |
| Folda-Scan | [oldjs/web-code-agent](https://github.com/oldjs/web-code-agent) | Web 应用 | TypeScript | 268 | 待确认 | 一个与代码库对话的 Web 应用，可以扫描本地文件夹，对其建立本地索引，从而用自然语言库对话。 | 350 |
| 文件桥 | [ppz-pro/file-bridge](https://github.com/ppz-pro/file-bridge) | Web 应用 | JavaScript | 258 | 否 | 一个简单的 JS 脚本，用来架设静态文件服务器。A 电脑在网页上打开一个本地文件目录，B 电脑就能下载里面的文件，两者不必在同一局域网。 | 270 |
| silkpulse | [2234839/silkpulse](https://github.com/2234839/silkpulse) | Web 应用 | TypeScript | 256 | 待确认 | 前端的远程页面调试工具。在页面插入一个脚本，就可以远程打开该网页的控制台，查看各种信息，接收实时报错，适合调试手机端页面。 | 416 |
| Video Transcript | [anghunk/video-transcript](https://github.com/anghunk/video-transcript) | Web 应用 | TypeScript | 256 | 否 | 识别视频语音、并自动添加字幕的 Web 应用。通过本地模型完成识别，视频、字幕、导出结果均在本地完成，不上传服务器。 另有一个同类应用 OpenSubs。 | 414 |
| Photo Relay | [zobor/photo-relay](https://github.com/zobor/photo-relay) | Web 应用 | TypeScript | 255 | 待确认 | 一个封面图片制作的在线工具。 Demo。 | 292 |
| Melody Canvas | [RylanBot/melody-canvas](https://github.com/RylanBot/melody-canvas) | Web 应用 | TypeScript | 253 | 待确认 | 一个开源网站，将音频可视化，可以导出视频。 | 344 |
| tlops | [tl-open-source/tl-ops-manage](https://github.com/tl-open-source/tl-ops-manage) | Web 应用 | Lua | 253 | 待确认 | 一个基于 openresty 的轻量级 API网关，方便 Web 应用的搭建，支持负载均衡、健康检查、服务熔断、服务限流、可视化管理等众多功能。（已迁移至 tl-open-source/tl-ops-manage） | 216 |
| PageTemplatify | [GeekAtTeam/PageTemplatify](https://github.com/GeekAtTeam/PageTemplatify) | Web 应用 | HTML | 251 | 待确认 | 静态 HTML 页面生成工具，内置各类模版，适合快速测试或展示网页。 | 356 |
| CWD | [anghunk/cwd](https://github.com/anghunk/cwd) | Web 应用 | TypeScript | 249 | 待确认 | 基于 Cloudflare Workers 的网站评论系统。 | 383 |
| Text to SVG | [JiuRanYa/text-to-svg](https://github.com/JiuRanYa/text-to-svg) | Web 应用 | TypeScript | 247 | 待确认 | 字体转 SVG 的工具网站，可以用来制作文字 Logo。 | 350 |
| 离线版问卷 | [chenbz777/questionnaire_web](https://github.com/chenbz777/questionnaire_web) | Web 应用 | Vue | 246 | 待确认 | 开源 Web 应用，用来设计和托管调查问卷/报名表。 | 379 |
| SnackBase | [lalitgehani/SnackBase](https://github.com/lalitgehani/SnackBase) | Web 应用 | Python | 241 | 否 | 一个通用的 Python 项目网页管理后端。 | 400 |
| pastebin-worker | [xiadd/pastebin-worker](https://github.com/xiadd/pastebin-worker) | Web 应用 | TypeScript | 239 | 待确认 | 一个基于 Cloudflare Worker 实现的文字/代码分享网站，类似于 Pastebin。 | 283 |
| aimAndShoot | [victorqribeiro/aimAndShoot](https://github.com/victorqribeiro/aimAndShoot) | Web 应用 | JavaScript | 235 | 待确认 | 一个纯概念的开源网页射击游戏，具有神经演化功能，软件会根据玩家的反应，对敌人进行增强，直到玩家失败。 | 84 |
| HTML Editor | [no-gravity/html_editor](https://github.com/no-gravity/html_editor) | Web 应用 | JavaScript | 234 | 待确认 | 一个最简易的 HTML 在线编辑器，可以实时自动预览效果。源码非常简单，有学习价值。 | 142 |
| Melody Workshop | [RylanBot/melody-workshop](https://github.com/RylanBot/melody-workshop) | Web 应用 | TypeScript | 233 | 是 | 基于 Web Audio API 实现纯前端的音频处理工具。 | 335 |
| alldocs.app | [ueberdosis/alldocs.app](https://github.com/ueberdosis/alldocs.app) | Web 应用 | PHP | 231 | 待确认 | 一个开源的在线文档格式转换器，底层是 Pandoc。（已归档） | 128 |
| AI 时间线 | [zhugezifang/ai_timeline](https://github.com/zhugezifang/ai_timeline) | Web 应用 | HTML | 231 | 待确认 | 一个有意思的网站，输入一个关键词，自动生成该词的时间线，上图是输入“github”的生成结果，它的代码仓库在 GitHub。 | 293 |
| PongHub | [DevXDojo/PongHub](https://github.com/DevXDojo/PongHub) | Web 应用 | Go | 227 | 待确认 | 一个开源的服务监控平台，通过 GitHub Actions 去监控服务是否正常在线。（已迁移至 DevXDojo/PongHub） | 359 |
| AI OCR | [TencentEdgeOne/pages-templates](https://github.com/TencentEdgeOne/pages-templates) | Web 应用 | 未知 | 218 | 待确认 | 在线免费 AI OCR（图片文字识别）工具，所使用的前端代码和 AI 提示词见这里，灵感来自 llama-ocr。 | 331 |
| StarLocator | [BengbuGuards/StarLocator](https://github.com/BengbuGuards/StarLocator) | Web 应用 | Python | 217 | 待确认 | 一个开源的天文学网页应用，上传星空的照片，就可以识别拍摄位置。 但是，限制条件比较多，需要照片清晰，并且包含至少5个天体，以及给出拍摄时间和多条铅垂线。 | 323 |
| 五子棋人机对战 | [mumuy/gobang](https://github.com/mumuy/gobang) | Web 应用 | JavaScript | 212 | 待确认 | 开源的小游戏，网页五子棋人机对战。 | 319 |
| repo-analytics | [repo-analytics/repo-analytics.github.io](https://github.com/repo-analytics/repo-analytics.github.io) | Web 应用 | JavaScript | 207 | 待确认 | 分析 GitHub 仓库信息的在线工具。（已归档） | 83 |
| mess-reader | [ppzreboot/epub-viewer](https://github.com/ppzreboot/epub-viewer) | Web 应用 | CoffeeScript | 204 | 待确认 | 一个网页的 Epub 阅读器，可以离线使用。（已迁移至 ppzreboot/epub-viewer） | 264 |
| Chatfairy | [yuxiaoy1/chatfairy](https://github.com/yuxiaoy1/chatfairy) | Web 应用 | HTML | 204 | 否 | 一个极简的 Python 脚本，只用115行，实现一个网页聊天室，使用 SSE 进行后端消息推送，对 Python 全栈开发感兴趣的朋友可以参考。 | 280 |
| X.Ryder | [pipijoe/xryder-web](https://github.com/pipijoe/xryder-web) | Web 应用 | TypeScript | 203 | 待确认 | 一套网站后台的 UI 开发模板。 | 328 |
| cats-of-jasnah | [countable/cats-of-jasnah](https://github.com/countable/cats-of-jasnah) | Web 应用 | JavaScript | 202 | 待确认 | 一个为2岁～4岁婴儿开发的网页游戏，让孩子选有多少只符合条件的猫，比如红色的猫有多少只。 | 93 |
| RSS Impact | [CaoMeiYouRen/rss-impact-server](https://github.com/CaoMeiYouRen/rss-impact-server) | Web 应用 | TypeScript | 195 | 待确认 | 一个开源的 RSS 在线订阅工具，支持各种机制的 Hook（网络钩子），可以用来触发各种操作。 | 323 |
| BrowserTime | [seanmiller802/BrowserTime](https://github.com/seanmiller802/BrowserTime) | Web 应用 | JavaScript | 186 | 待确认 | Chrome 浏览器的插件，显示一个仪表盘，分析你的浏览历史，显示你在哪些网站花费最多时间。 | 139 |
| element-admin | [umi-soft/element-admin](https://github.com/umi-soft/element-admin) | Web 应用 | Vue | 182 | 待确认 | 基于 vue + elementUI 构建的网站管理后台脚手架。 | 39 |
| Flowers | [snailfrying/flowers](https://github.com/snailfrying/flowers) | Web 应用 | TypeScript | 180 | 待确认 | 开源的浏览器 AI 助手插件，提供网页翻译、问答、笔记等功能。 | 378 |
| Netease Recent Profile | [zonemeen/netease-recent-profile](https://github.com/zonemeen/netease-recent-profile) | Web 应用 | EJS | 169 | 待确认 | 这个开源工具可以将你的网易云音乐的听歌记录生成一张 SVG 图片，插入网页。 | 230 |
| Tiny SVG | [hehehai/tiny-svg](https://github.com/hehehai/tiny-svg) | Web 应用 | TypeScript | 165 | 待确认 | 开源的网页版 SVG 压缩，可以在线试用。 | 374 |
| Page Magic | [khaledh/pagemagic](https://github.com/khaledh/pagemagic) | Web 应用 | TypeScript | 160 | 待确认 | 一个 Chrome 的 AI 插件，输入你对当前网页的修改描述，它自动将改好的网页呈现在浏览器里，需要 Anthropic API。 | 352 |
| LaTeX 排版生成器 | [softmaple/softmaple](https://github.com/softmaple/softmaple) | Web 应用 | TypeScript | 160 | 待确认 | 一个开源的网页编辑器，可以将文本排版转成 LaTeX 代码。（已迁移至 softmaple/softmaple） | 190 |
| Chokoku CAD | [itta611/ChokokuCAD](https://github.com/itta611/ChokokuCAD) | Web 应用 | JavaScript | 156 | 待确认 | 基于浏览器的 CAD 建模工具。 | 195 |
| hugo-leetcode-dashboard | [lryong/hugo-leetcode-dashboard](https://github.com/lryong/hugo-leetcode-dashboard) | Web 应用 | Python | 155 | 待确认 | 一个将个人的 LeetCode 答题记录汇总的工具，展示题号、题目、你的解答、 题目通过率等，然后一键生成一个 Hugo 网站。 | 116 |
| Web MediaDevices Player | [canwdev/web-mediadevices-player](https://github.com/canwdev/web-mediadevices-player) | Web 应用 | Vue | 153 | 待确认 | 网页版的 HDMI 采集卡，也可用作 Webcam 查看器，用来在网页上处理输入的视频/音频，同时提供 Tauri 打包的客户端。 | 303 |
| gradex | [jwenjian/gradex](https://github.com/jwenjian/gradex) | Web 应用 | Vue | 153 | 待确认 | 一个开源的在线工具，从上传的图片里面提取两种主色，生成一张渐变的背景图，可以下载。 | 77 |
| 链图 | [wind-liang/link-to-image](https://github.com/wind-liang/link-to-image) | Web 应用 | TypeScript | 153 | 待确认 | 一个开源的在线工具，将网址转成一张包含二维码、网站标题和简介的图片。 | 339 |
| 在线剪贴板 | [zxcv0221/netcut](https://github.com/zxcv0221/netcut) | Web 应用 | HTML | 150 | 否 | 作者用 AI 生成的一个简单项目，在线的文本分享网站，会生成分享链接，可设置密码，包括前端和后端。 | 333 |
| Web Design AI Agent | [mggger/WebCraft](https://github.com/mggger/WebCraft) | Web 应用 | TypeScript | 148 | 待确认 | 开源的 AI 应用，根据文字描述和图片生成网页，使用 Claude AI 模型，部署在 Cloudflare worker。 | 343 |
| CanvasCast | [nine19een/CanvasCast](https://github.com/nine19een/CanvasCast) | Web 应用 | TypeScript | 145 | 待确认 | 白板录制的网页应用，在浏览器中直接绘制、演示、录制白板风格的内容。 | 398 |
| SimpleCTO screenshot | [simplecto/screenshots](https://github.com/simplecto/screenshots) | Web 应用 | Python | 145 | 待确认 | 一个在线生成网站截图的工具，用户提交 URL，就能下载网页截图，代码开源。（已归档） | 101 |
| Popup translation | [fzdwx/popup-translation](https://github.com/fzdwx/popup-translation) | Web 应用 | TypeScript | 144 | 待确认 | 划词翻译工具。选中一个词以后，它会唤起一个本机的 WebView 窗口，在该窗口中返回翻译网站的结果。（已归档） | 243 |
| Hakuba | [YeungKC/Hakuba](https://github.com/YeungKC/Hakuba) | Web 应用 | Svelte | 143 | 待确认 | 这个工具可以把 GitHub 讨论区（GitHub Discussion）转变成一个静态的博客网站。并且配置了自动构建，只要论坛发生变动，就会重新构建网站。 | 216 |
| Hexo Cheatsheets Theme | [glazec/hexo-cheatsheets](https://github.com/glazec/hexo-cheatsheets) | Web 应用 | CSS | 139 | 待确认 | 一个 Hexo 的主题，可以用来制作速查表（cheatsheet）网站，参见 devhints.io 的例子。（已归档） | 95 |
| T-Rex Runner | [shlomnissan/trex-runner](https://github.com/shlomnissan/trex-runner) | Web 应用 | C | 138 | 待确认 | Chrome 浏览器内置的“恐龙跳跃”小游戏，被网友从 JavaScript 改成了 C 语言版本。（已迁移至 shlomnissan/trex-runner） | 165 |
| Path Motion | [YYsuni/path-motion](https://github.com/YYsuni/path-motion) | Web 应用 | TypeScript | 137 | 待确认 | SVG 的路径动画开发工具，可以在线体验。 | 344 |
| Claude 中国用户检测工具 | [gokuscraper/claude-tester](https://github.com/gokuscraper/claude-tester) | Web 应用 | TypeScript | 135 | 待确认 | 一键识别你是否被 Claude Code 标记为中国用户，在线体验。 另有一个类似应用 ClaudeFlag。 | 403 |
| 蒙太奇字幕翻译器 | [MontageSubs/subtitle-translator](https://github.com/MontageSubs/subtitle-translator) | Web 应用 | TypeScript | 134 | 否 | 开源的在线字幕翻译工具，采用神经机器翻译（NMT），前端部署在 GitHub Pages，后端运行在 Cloudflare Workers。 | 422 |
| WeFinance-Copilot | [calderbuild/WeFinance](https://github.com/calderbuild/WeFinance) | Web 应用 | Python | 133 | 待确认 | 一个开源的 Web 应用，用户上传账单，它会用 AI 进行识别和财务分析。（已迁移至 calderbuild/WeFinance） | 375 |
| PhotoStack | [corbindavenport/photostack](https://github.com/corbindavenport/photostack) | Web 应用 | JavaScript | 128 | 待确认 | 为图片添加水印的在线工具，代码开源。 | 335 |
| navsite | [wubh2012/navsite](https://github.com/wubh2012/navsite) | Web 应用 | JavaScript | 127 | 待确认 | 将飞书多维表格转成一个导航网站。（已归档） | 372 |
| shift | [hubenchang0515/shift](https://github.com/hubenchang0515/shift) | Web 应用 | JavaScript | 126 | 待确认 | 一个基于 WebAssembly 的在线代码编辑器，支持直接在网页运行 Python、Lua、Ruby 等语言。 | 378 |
| notion2md | [thinkerchan/notion2md](https://github.com/thinkerchan/notion2md) | Web 应用 | 未知 | 126 | 待确认 | 一个示例项目，将 Notion 作为数据源，通过 GitHub Action 转成 Markdown 文件，生成网站。 | 321 |
| Akwaba | [ousmanedev/akwaba](https://github.com/ousmanedev/akwaba) | Web 应用 | Ruby | 122 | 否 | 一个很有创意的项目，将 Notion 作为网站评论系统的后端，数据都储存在 Notion 表格里面。 | 164 |
| 结印 | [huanglizhuo/Ketsuin](https://github.com/huanglizhuo/Ketsuin) | Web 应用 | JavaScript | 121 | 待确认 | 一个 Web 应用，通过火影忍者的手势输入法，摄像头识别手势进行文字输入。 | 386 |
| jokenpo | [victorqribeiro/jokenpo](https://github.com/victorqribeiro/jokenpo) | Web 应用 | JavaScript | 121 | 待确认 | 一个网页游戏，使用机器学习算法，让玩家与计算机进行“剪刀石头布”游戏。 | 71 |
| Web Captioner | [bensonruan/Chrome-Web-Speech-API](https://github.com/bensonruan/Chrome-Web-Speech-API) | Web 应用 | JavaScript | 117 | 待确认 | 一个网页的语音转文字工具，使用 Chrome 浏览器的 Web Speech API，支持中文，代码开源，这里还有一篇介绍文章。 | 173 |
| fastai-cnn-camera-app | [TylerNoblett/fastai-cnn-camera-app](https://github.com/TylerNoblett/fastai-cnn-camera-app) | Web 应用 | JavaScript | 116 | 待确认 | 一个示例项目，如何在网页上使用神经网络，识别照片里面的物体，比如人、树、椅子等等。 | 99 |
| Finger Pool | [victorqribeiro/fingerPool](https://github.com/victorqribeiro/fingerPool) | Web 应用 | JavaScript | 115 | 待确认 | 开源的 2D 网页桌球游戏，撞击效果做得很好。 | 148 |
| image-flow | [one-piece-official/ImageFlow](https://github.com/one-piece-official/ImageFlow) | Web 应用 | JavaScript | 110 | 待确认 | 一个网页图片的动画特效的 React 组件，特效通过OpenGL ES 编写，在 GPU 执行。 | 245 |
| termdev | [taotao7/termdev](https://github.com/taotao7/termdev) | Web 应用 | JavaScript | 107 | 待确认 | 直接在终端，通过连接 Chrome Devtool 调试网页。 | 379 |
| Kindle2Flomo | [Tit1e/kindle2Flomo](https://github.com/Tit1e/kindle2Flomo) | Web 应用 | Vue | 107 | 待确认 | Kindle 笔记导出工具，可以在线导出，然后写入笔记软件 Flomo。 | 167 |
| 四象限编辑器 | [KwokKwok/slide-lab](https://github.com/KwokKwok/slide-lab) | Web 应用 | JavaScript | 106 | 待确认 | 开源的在线工具，在网页上编辑、生成四象限图，可用于插图、PPT 等。 | 327 |
| chromium-style-qrcode-generator-with-wasm | [liuliangsir/chromium-style-qrcode-generator-with-wasm](https://github.com/liuliangsir/chromium-style-qrcode-generator-with-wasm) | Web 应用 | JavaScript | 105 | 是 | 使用 Rust 和 WebAssembly 技术的 Chrome 风格二维码生成器，纯网页应用，不需要后端。（已归档） | 353 |
| npm-unpkg | [uiwjs/npm-unpkg](https://github.com/uiwjs/npm-unpkg) | Web 应用 | TypeScript | 103 | 待确认 | 一个在线工具，可以查看 JS 软件包里面包含哪些文件，每个文件的源码。 | 138 |
| IPFS telegra.ph | [chenjia404/ipfs-telegra.ph](https://github.com/chenjia404/ipfs-telegra.ph) | Web 应用 | JavaScript | 102 | 待确认 | 一个在 ipfs 上写文章的极简发布工具，从网页输入文章发布到 ipfs。 | 319 |
| Post-Pages-to-IPFS | [SaltyLeo/Post-Pages-to-IPFS](https://github.com/SaltyLeo/Post-Pages-to-IPFS) | Web 应用 | HTML | 98 | 待确认 | 一个开源的在线工具，可以将文章发布到 IPFS 网络。一经发布就无法再删改，理论上可以永久储存。 | 134 |
| sonarwhal | [webhintio/online-service](https://github.com/webhintio/online-service) | Web 应用 | TypeScript | 94 | 待确认 | 微软推出的开源网页 lint 工具（源码仓库），可以在线扫描网页，提供无障碍、互通性、性能、PWA、安全五个方面的扫描结果，给出改进点。（已归档；已迁移至 webhintio/online-service） | 5 |
| XJY Editor | [lizhaowu-79/xjyeditor](https://github.com/lizhaowu-79/xjyeditor) | Web 应用 | HTML | 93 | 待确认 | 一个纯静态的网页应用，采用表格形式可视化编辑 XML / KML / JSON / YAML 文件。 | 420 |
| JYunCMS | [JYunCMS/jyun-cms-doc](https://github.com/JYunCMS/jyun-cms-doc) | Web 应用 | CSS | 92 | 待确认 | 一个轻量级的 Java CMS，可以便捷地搭建自己的网站。 | 63 |
| Direct Light | [oukeming64-tech/direct-light](https://github.com/oukeming64-tech/direct-light) | Web 应用 | TypeScript | 92 | 待确认 | 网页模拟摄影棚灯光。 | 401 |
| GoMailer | [DuanJiaNing/GoMailer](https://github.com/DuanJiaNing/GoMailer) | Web 应用 | Go | 90 | 待确认 | 一个轻量的电子邮件推送开源工具，可以与网站的用户反馈、留言等功能进行集成，将数据填入模板，投递到指定的邮箱。 | 101 |
| Web Cursor | [siuming-qiu/web-cursor](https://github.com/siuming-qiu/web-cursor) | Web 应用 | TypeScript | 90 | 待确认 | 浏览器里的 AI 编码沙箱，AI 生成 React 项目后，在 WebContainer 中安装依赖、启动网页预览，如果报错自动让 AI 自主修复。 | 403 |
| AcousticKeyBoard | [ZhuoZhuoCrayon/AcousticKeyBoard-Web](https://github.com/ZhuoZhuoCrayon/AcousticKeyBoard-Web) | Web 应用 | Python | 88 | 待确认 | 一个 Web 应用，可以根据击键声，判断输入内容，另有 App。 | 335 |
| 刷新率体验 | [MaskerPRC/refresh-rate-expericence](https://github.com/MaskerPRC/refresh-rate-expericence) | Web 应用 | Vue | 81 | 待确认 | 一个 Web 应用，让用户拖动虚拟窗口，体验不同的屏幕刷新率造成的 UI 延迟，代码开源。 | 359 |
| Project River | [Lionad-Morotar/project-river](https://github.com/Lionad-Morotar/project-river) | Web 应用 | TypeScript | 78 | 待确认 | Git 仓库提交历史的可视化河流图，支持多项目对比、贡献者信息等特性，在线体验。 | 394 |
| naviix | [wswmsword/naviix](https://github.com/wswmsword/naviix) | Web 应用 | TypeScript | 76 | 待确认 | 网页的键盘导航库，通过上下左右的方向键，选取网页的焦点元素。 | 351 |
| New SVG Viewer | [liujuntao123/new-svg-viewer](https://github.com/liujuntao123/new-svg-viewer) | Web 应用 | TypeScript | 75 | 待确认 | 开源的 SVG 预览网站。 | 339 |
| 深蹲计数器 | [zhaoolee/sport](https://github.com/zhaoolee/sport) | Web 应用 | JavaScript | 73 | 待确认 | 一个开源的 Web 应用，通过移动设备的加速度计，实现深蹲计数。 | 310 |
| 魔尺 | [regomne/magic-snake](https://github.com/regomne/magic-snake) | Web 应用 | TypeScript | 71 | 待确认 | 一个开源的 3D 造型设计工具，在网页上设计 3D 魔尺，在线体验。 | 407 |
| dazhengTools | [dazhengs/tools](https://github.com/dazhengs/tools) | Web 应用 | Vue | 70 | 是 | 开源的纯前端在线加/解密工具箱，可以离线使用。 | 324 |
| Link Checker | [isixe/LinkChecker](https://github.com/isixe/LinkChecker) | Web 应用 | TypeScript | 70 | 待确认 | 网站链接检查器，输入网站链接，找出其中的死链接，代码开源。 | 353 |
| Scroll to text fragment 生成器 | [chunliu/sttf-url-generator](https://github.com/chunliu/sttf-url-generator) | Web 应用 | JavaScript | 68 | 待确认 | Chrome 浏览器的扩展，可以对选中的网页文字，生成一个 URL。其他用户访问这个 URL，打开网页后，就会自动滚动到这段文字。它的原理是使用了 Chrome 浏览器的新功...（已归档） | 113 |
| Email Builder | [heiheihoho1213/monto-email-builder](https://github.com/heiheihoho1213/monto-email-builder) | Web 应用 | TypeScript | 67 | 待确认 | 邮件模板的 React 拖拽编辑器，在线试用。 | 405 |
| htpdate | [bobwen-dev/htpdate](https://github.com/bobwen-dev/htpdate) | Web 应用 | C | 60 | 否 | 向服务器发出 HTTP 请求，服务器会返回请求时间。利用这个原理，这个工具向多个网站服务器发出请求，从中获取准确的当前时间，用于校准系统时间。它适用于无法使用 ntp 设置系... | 183 |
| ew-color-picker | [eveningwater/ew-color-picker](https://github.com/eveningwater/ew-color-picker) | Web 应用 | TypeScript | 59 | 待确认 | 一个插件式的颜色选择器，用于 Web 应用。 | 422 |
| group-by-repo-on-github | [foamzou/group-by-repo-on-github](https://github.com/foamzou/group-by-repo-on-github) | Web 应用 | JavaScript | 55 | 待确认 | 油猴脚本，用来处理 GitHub 的网页搜索结果，可以根据仓库分类，并自动获取分页结果，即不用点击“下一页”了。（已归档） | 176 |
| Comments | [hidaviddong/comments](https://github.com/hidaviddong/comments) | Web 应用 | TypeScript | 51 | 待确认 | 一个开源的网页评论系统，类似于 Vercel Comment，可以对页面的各个部分拉框评论。它采用 GitHub 的身份认证，数据放在 supabase。（已迁移至 hidaviddong/comments） | 282 |
| apple refund assistant | [seth-shi/apple-refund-assistant](https://github.com/seth-shi/apple-refund-assistant) | Web 应用 | PHP | 47 | 待确认 | 一个开源的 Web 应用，用于即时处理苹果回传的消费数据，帮助开发者防范欺诈退款。 | 368 |
| MD-Vault | [xiangc579/md-vault](https://github.com/xiangc579/md-vault) | Web 应用 | HTML | 47 | 待确认 | 一个 Web 应用，使用 Markdown 格式保存 2FA 双因素认证的动态时间码，通过网页看板查看。 | 419 |
| Tab Hive | [MaskerPRC/tab-hive](https://github.com/MaskerPRC/tab-hive) | Web 应用 | JavaScript | 45 | 否 | 多个窗格同时打开网页，省去切换标签页的麻烦，点击可以全屏查看单个网站。有网页版，也有桌面版。 | 369 |
| svg2lottie | [XueHua-s/svg2lottie](https://github.com/XueHua-s/svg2lottie) | Web 应用 | TypeScript | 44 | 待确认 | 基于 Rust + WebAssembly 的网页应用，将 SVG 与 CSS 动画编译为 Lottie JSON 格式。 | 425 |
| NextTalk | [Mebius1916/NextTalk_web](https://github.com/Mebius1916/NextTalk_web) | Web 应用 | TypeScript | 41 | 否 | 一个基于 Next.js 的网页版实时聊天工具，使用说明详见它的桌面版，可以作为开发参考。 | 324 |
| 发送短消息的 App | [maxchehab/Unofficial-Google-Messages-Desktop-App](https://github.com/maxchehab/Unofficial-Google-Messages-Desktop-App) | Web 应用 | Makefile | 31 | 否 | 谷歌官方推出了一个网页应用，使你可以在浏览器上远程通过自己的手机发短消息。有人使用了它的底层 API，做成一个桌面 App，可以在电脑桌面上发短信。 | 31 |
| Portfolio | [austenstone/portfolio](https://github.com/austenstone/portfolio) | Web 应用 | TypeScript | 29 | 待确认 | 一个基于 Docusaurus 的个人静态网站的模版，查看效果。 | 356 |
| ssdt | [62726164/a-survey-of-security-dot-txt](https://github.com/62726164/a-survey-of-security-dot-txt) | Web 应用 | 未知 | 未知 | 待确认 | 网站的 security.txt 文件提供安全漏洞的联系信息。这个项目抓取了世界前100万个网站的 security.txt 文件。（仓库不可访问） | 141 |
| Codia | [AaronConlon/codia](https://github.com/AaronConlon/codia) | Web 应用 | 未知 | 未知 | 待确认 | 开源的代码片段美化工具，在线试用。（仓库不可访问） | 405 |
| Text to Logo & Favicon | [airyland/logo.surf](https://github.com/airyland/logo.surf) | Web 应用 | 未知 | 未知 | 待确认 | 一个制作文字徽标（logo 和 favicon）的在线工具，代码开源。（仓库不可访问） | 313 |
| wechat-article-exporter | [jooooock/wechat-article-exporter](https://github.com/jooooock/wechat-article-exporter) | Web 应用 | 未知 | 未知 | 待确认 | 开源的微信公众号文章在线导出工具，可用来批量下载某个公众号的文章。（仓库不可访问） | 322 |
| civitas | [sizeofcat/civitas](https://github.com/sizeofcat/civitas) | Web 应用 | 未知 | 未知 | 待确认 | 一个 JavaScript 写的网页策略模拟类游戏。（仓库不可访问） | 69 |
| 旅游翻译器 | [traveltranslator1/traveltranslator1](https://github.com/traveltranslator1/traveltranslator1) | Web 应用 | 未知 | 未知 | 待确认 | 网友做的旅行翻译网站，支持对话翻译和拍照翻译，代码开源。（仓库不可访问） | 346 |
| HotHub | [w4n9hu1/hot-hub-web](https://github.com/w4n9hu1/hot-hub-web) | Web 应用 | 未知 | 未知 | 待确认 | 开源的热点话题查看和搜索网站，展示话题的热度趋势，基于 Next.js。（仓库不可访问） | 323 |
| 臆病な魔女 | [yui540/Cowardly-Witch](https://github.com/yui540/Cowardly-Witch) | Web 应用 | 未知 | 未知 | 待确认 | 一个具有非常酷炫动画的日本动漫网站，代码开源。（仓库不可访问） | 64 |
| kkTerminal | [zyyzyykk/kkTerminal](https://github.com/zyyzyykk/kkTerminal) | Web 应用 | 未知 | 未知 | 待确认 | 一个开源的网页终端，在网页上通过 SSH 连入远程主机。（仓库不可访问） | 325 |

## 浏览器扩展

| 名称 | GitHub | 工具类型 | 开发语言 | star 数 | 是否纯前端 | 简介 | 来源期号 |
| --- | --- | --- | --- | ---: | --- | --- | --- |
| Refined GitHub | [refined-github/refined-github](https://github.com/refined-github/refined-github) | 浏览器扩展 | TypeScript | 32679 | 是 | 浏览器扩展，为 GitHub 增加很多方便的功能，比如静态资源文件的下载次数统计等。（已迁移至 refined-github/refined-github） | 65 |
| octotree | [ovity/octotree](https://github.com/ovity/octotree) | 浏览器扩展 | JavaScript | 23351 | 是 | 一个浏览器插件，可以将 GitHub 的仓库变成文件浏览器，提供便于查看的树状文件结构。 | 62 |
| puppeteer-recorder | [checkly/headless-recorder](https://github.com/checkly/headless-recorder) | 浏览器扩展 | JavaScript | 15310 | 是 | Chrome 浏览器插件，能够将操作录制成脚本，用于浏览器自动化。（已归档；已迁移至 checkly/headless-recorder） | 65 |
| Headless recorder | [checkly/headless-recorder](https://github.com/checkly/headless-recorder) | 浏览器扩展 | JavaScript | 15310 | 是 | 一个 Chrome 浏览器插件，自动记录你的操作，转成 Puppeteer 或 Playwright 脚本，从而实现浏览器操作自动化。（已归档） | 127 |
| Nanobrowser | [nanobrowser/nanobrowser](https://github.com/nanobrowser/nanobrowser) | 浏览器扩展 | TypeScript | 14660 | 是 | 一个开源的 Chrome 插件，基于 AI 大模型，使用自然语言操纵浏览器，可以看作 OpenAI Operator 的替代品。 类似的工具还有 Browser use，它是... | 344 |
| Plasmo | [PlasmoHQ/plasmo](https://github.com/PlasmoHQ/plasmo) | 浏览器扩展 | TypeScript | 13364 | 是 | 一个开发 Chrome 浏览器插件的框架。 | 421 |
| ChatGPT Box | [ChatGPTBox-dev/chatGPTBox](https://github.com/ChatGPTBox-dev/chatGPTBox) | 浏览器扩展 | JavaScript | 10806 | 是 | 浏览器插件，将 ChatGPT 与浏览器融合，同时对常用网站做了 ChatGPT 加强。（已迁移至 ChatGPTBox-dev/chatGPTBox） | 247 |
| Read Frog | [mengxi-ream/read-frog](https://github.com/mengxi-ream/read-frog) | 浏览器扩展 | TypeScript | 10788 | 是 | 一个浏览器插件，可以翻译页面，提取文章主要内容，给出单词和句子和详细解释，代码开源。 | 351 |
| ChatHub | [chathub-dev/chathub](https://github.com/chathub-dev/chathub) | 浏览器扩展 | TypeScript | 10660 | 是 | 浏览器插件，在一个页面中同时使用多个 GPT （ChatGPT、new Bing Chat、Google Bard、Claude 等）。 | 265 |
| buster | [dessant/buster](https://github.com/dessant/buster) | 浏览器扩展 | JavaScript | 9448 | 是 | 浏览器插件，使用语音识别完成 reCAPTCHA 验证码。 | 137 |
| web-clipper | [webclipper/web-clipper](https://github.com/webclipper/web-clipper) | 浏览器扩展 | TypeScript | 6891 | 是 | Chrome 浏览器插件，支持一键将网页内容存储到多个平台，包括 GitHub、Notion、OneNote、语雀、有道等。 | 79 |
| uBlacklist | [iorate/ublacklist](https://github.com/iorate/ublacklist) | 浏览器扩展 | TypeScript | 6710 | 是 | 一个浏览器插件，可以从 Google/Bing 的搜索结果里面，去除指定网站或 URL。 | 191 |
| Translate Web Pages | [FilipePS/Traduzir-paginas-web](https://github.com/FilipePS/Traduzir-paginas-web) | 浏览器扩展 | JavaScript | 6118 | 是 | 一个替代 Chrome 内置翻译功能的浏览器插件，调用 Google 或者 Yandex 的翻译 API。 | 234 |
| Le Git Graph | [NirmalScaria/le-git-graph](https://github.com/NirmalScaria/le-git-graph) | 浏览器扩展 | JavaScript | 5849 | 是 | Chrome 浏览器插件，在 GitHub 页面显示各个提交之间的图形关系。 | 237 |
| Extension.js | [extension-js/extension.js](https://github.com/extension-js/extension.js) | 浏览器扩展 | TypeScript | 5244 | 是 | 一个浏览器插件开发的工具库，帮你快速开发一个插件。（已迁移至 extension-js/extension.js） | 385 |
| ClearURLs | [ClearURLs/Addon](https://github.com/ClearURLs/Addon) | 浏览器扩展 | JavaScript | 5193 | 是 | 一个浏览器插件，自动删除 URL 里面的访问者追踪参数。 | 156 |
| Memex | [memexgarden/memex-legacy](https://github.com/memexgarden/memex-legacy) | 浏览器扩展 | TypeScript | 4726 | 是 | 浏览器插件，可以对书签和浏览历史进行全文搜索。（已归档；已迁移至 memexgarden/memex-legacy） | 83 |
| code-box | [027xiguapi/code-box](https://github.com/027xiguapi/code-box) | 浏览器扩展 | TypeScript | 4173 | 是 | 一个开源的浏览器插件，用来解除 CSDN/知乎/脚本之家/博客园/博客园/51CTO博客等网站的限制（比如要求登录）。 | 311 |
| MultiPost | [leaperone/MultiPost-Extension](https://github.com/leaperone/MultiPost-Extension) | 浏览器扩展 | TypeScript | 4019 | 是 | 一个开源的浏览器插件，一键发布内容到多个平台（知乎、微博、小红书、抖音、推特、脸书等）。（已迁移至 leaperone/MultiPost-Extension） | 336 |
| dnote | [dnote/dnote](https://github.com/dnote/dnote) | 浏览器扩展 | Go | 3111 | 否 | 开源的知识管理软件，支持 Web 、命令行和浏览器插件。 | 98 |
| Gitako | [EnixCoda/Gitako](https://github.com/EnixCoda/Gitako) | 浏览器扩展 | TypeScript | 2613 | 是 | 一个浏览器插件（支持 Chrome、Edge、Firefox），浏览 GitHub 时可以在网页上显示文件树。 | 132 |
| BookmarkHub | [dudor/BookmarkHub](https://github.com/dudor/BookmarkHub) | 浏览器扩展 | TypeScript | 2607 | 是 | 一个浏览器插件，可以跨浏览器进行书签同步，数据存储在 GitHub Gist。 | 165 |
| WebChat | [molvqingtai/WebChat](https://github.com/molvqingtai/WebChat) | 浏览器扩展 | TypeScript | 2569 | 否 | 开源的浏览器插件，基于 WebRTC，为同一个页面的访问者建立去中心化、无服务器的匿名聊天，可用于任意网站。 | 320 |
| Banana Prompt Quicker | [glidea/banana-prompt-quicker](https://github.com/glidea/banana-prompt-quicker) | 浏览器扩展 | JavaScript | 2401 | 是 | 一个开源的浏览器插件，收集 Nano Banana 模型的热门提示词，方便复用。 | 376 |
| little-rat | [dnakov/little-rat](https://github.com/dnakov/little-rat) | 浏览器扩展 | JavaScript | 2331 | 是 | 一个 Chrome 插件，用来统计并关闭其他插件发出的 HTTP 请求，可以了解插件是否在偷偷上传数据。 | 274 |
| Redirector | [einaregilsson/Redirector](https://github.com/einaregilsson/Redirector) | 浏览器扩展 | JavaScript | 2119 | 是 | 一个非常有用的浏览器插件，可以指定 URL 规则，一旦匹配，就会自动跳转到指定的网址。 | 193 |
| SingleFileZ | [gildas-lormeau/SingleFileZ](https://github.com/gildas-lormeau/SingleFileZ) | 浏览器扩展 | JavaScript | 1952 | 是 | 一个浏览器扩展，可以将网页和上面的静态资源打包成一个 zip 文件。 | 85 |
| 懒猫书签 | [Alanrk/LazyCat-Bookmark-Cleaner](https://github.com/Alanrk/LazyCat-Bookmark-Cleaner) | 浏览器扩展 | JavaScript | 1863 | 是 | 开源的 Chrome 插件，一键清理失效链接和空文件夹。 类似插件还有 Bookmark Pro。 | 332 |
| Read Aloud | [Read-Aloud/read-aloud](https://github.com/Read-Aloud/read-aloud) | 浏览器扩展 | JavaScript | 1812 | 是 | 开源的浏览器朗读插件，可以朗读整个网页或选定文本，支持40多种语言，包括中文。（已迁移至 Read-Aloud/read-aloud） | 182 |
| Chrome 插件源码查看器 | [Rob--W/crxviewer](https://github.com/Rob--W/crxviewer) | 浏览器扩展 | JavaScript | 1734 | 是 | 这是一个 Chrome 浏览器插件，作用是查看（或下载）其他浏览器插件的源码。 | 107、208 |
| show-facebook-computer-vision-tags | [ageitgey/show-facebook-computer-vision-tags](https://github.com/ageitgey/show-facebook-computer-vision-tags) | 浏览器扩展 | JavaScript | 1484 | 是 | Facebook 从2016年4月开始，对用户上传的每张照片进行机器识别，给出内容的关键词。这些关键词都随照片一起发送，但不会对用户显示。这个 Chrome 浏览器浏览器插件... | 67 |
| AIPex | [AIPexStudio/AIPex](https://github.com/AIPexStudio/AIPex) | 浏览器扩展 | TypeScript | 1297 | 是 | 周刊以前介绍过的一个开源 Chrome 插件，功能现在扩展了，可以通过 AI 进行浏览器自动化。 | 367 |
| 哔哩哔哩字幕列表 | [IndieKKY/bilibili-subtitle](https://github.com/IndieKKY/bilibili-subtitle) | 浏览器扩展 | TypeScript | 1201 | 是 | 一个浏览器扩展，列出 BiliBili 视频字幕内容，用户点击就可以跳转到相应的视频位置。 | 255 |
| NativeMind | [NativeMindBrowser/NativeMindExtension](https://github.com/NativeMindBrowser/NativeMindExtension) | 浏览器扩展 | TypeScript | 1139 | 是 | 开源的浏览器插件，为浏览器接入 AI，可以替代 ChatGPT 插件，支持本地模型。 | 368 |
| GayHub | [jawil/GayHub](https://github.com/jawil/GayHub) | 浏览器扩展 | JavaScript | 1122 | 是 | Chrome 浏览器插件，优化 GitHub 使用体验，提供项目目录树、文内目录导航、图片全屏预览等功能。 | 96 |
| shift-ctrl-f | [model-zoo/shift-ctrl-f](https://github.com/model-zoo/shift-ctrl-f) | 浏览器扩展 | JavaScript | 1100 | 是 | 一个 Chrome 浏览器插件，使用语义而不是精确匹配来搜索网页。用户输入问题，它返回网页上最相关的段落。目前只支持英文。（已归档） | 122 |
| Spotify-Lyrics | [mantou132/Spotify-Lyrics](https://github.com/mantou132/Spotify-Lyrics) | 浏览器扩展 | JavaScript | 1062 | 是 | Chrome 浏览器插件，可以在 Spotify Web Player 里面显示歌词，歌词来自网易音乐的接口。 | 96 |
| Howdz Dashboard | [leon-kfd/Dashboard](https://github.com/leon-kfd/Dashboard) | 浏览器扩展 | Vue | 1052 | 是 | 一个开源的浏览器插件，可以自定义浏览器的起始页。 | 226 |
| Vialer-js | [voys/vialer-js](https://github.com/voys/vialer-js) | 浏览器扩展 | JavaScript | 1006 | 是 | 一个基于 WebRTC 技术的实时通讯平台，可以实现 P2P 的文字聊天、语音和视频对话。（已迁移至 voys/vialer-js） | 16 |
| Extension Manager | [JasonGrass/auto-extension-manager](https://github.com/JasonGrass/auto-extension-manager) | 浏览器扩展 | JavaScript | 885 | 是 | 一个浏览器插件，用来管理浏览器安装的各种插件，弥补系统自带的扩展管理器的不足。 | 272 |
| VideoAdGuard | [VideoAIGuard/plugin](https://github.com/VideoAIGuard/plugin) | 浏览器扩展 | TypeScript | 857 | 是 | 开源的浏览器插件，使用 AI 自动识别和跳过 B 站视频里面插入的广告片段。（已迁移至 VideoAIGuard/plugin） | 363 |
| Material You NewTab | [prem-k-r/MaterialYouNewTab](https://github.com/prem-k-r/MaterialYouNewTab) | 浏览器扩展 | JavaScript | 799 | 是 | 一个 Chrome 插件，用来定制新标签的主页。 | 393 |
| QuickGo | [Dolov/chrome-QuickGo](https://github.com/Dolov/chrome-QuickGo) | 浏览器扩展 | TypeScript | 779 | 是 | 很多网站会将外链导向一个中间页面，从那里跳转打开。这个开源的 Chrome 浏览器插件，可以省掉这个步骤，自动打开目标页面，支持自定义规则。 | 344 |
| Sync your cookie | [jackluson/sync-your-cookie](https://github.com/jackluson/sync-your-cookie) | 浏览器扩展 | TypeScript | 722 | 是 | 开源的 Chrome 插件，将 Cookie 同步到 Cloudflare，用于在不同设备之间共享 Cookie。 | 353 |
| context-note | [betterRunner/context-note](https://github.com/betterRunner/context-note) | 浏览器扩展 | Vue | 716 | 是 | 一个 Chrome 浏览器插件，可以对网页做笔记，下次打开该网页，笔记就会显示，并提供富文本编辑器和笔记标签。 | 181 |
| Tab Harbor | [V-IOLE-T/tab-harbor](https://github.com/V-IOLE-T/tab-harbor) | 浏览器扩展 | JavaScript | 638 | 是 | 开源的 Chrome 插件，把新打开的标签主页变成标签管理器。 另有一个类似插件 Tab Out。 | 394 |
| BrainyAI | [luyu0279/BrainyAI](https://github.com/luyu0279/BrainyAI) | 浏览器扩展 | TypeScript | 542 | 是 | 一个开源的 Chrome 插件，在侧边栏加载 AI 模型，是类似产品 Sider AI, Monica, Merlin, 和 MaxAI 的免费替代品。 | 305 |
| Pair Translate | [Cookee24/PairTranslate](https://github.com/Cookee24/PairTranslate) | 浏览器扩展 | TypeScript | 486 | 是 | 一个开源的浏览器插件，用来翻译网页，可以配置翻译服务提供商或 AI 模型。 | 373 |
| GitHub Web IDE | [zvizvi/GitHub-Web-IDE](https://github.com/zvizvi/GitHub-Web-IDE) | 浏览器扩展 | JavaScript | 477 | 是 | 一个浏览器插件，为 GitHub 和 Gitlab 的仓库主页加入“在 Web IDE 打开”的按钮。 | 189 |
| UICloner Extension | [AndySpider/uicloner-extension](https://github.com/AndySpider/uicloner-extension) | 浏览器扩展 | TypeScript | 466 | 是 | 浏览器插件，一键克隆任意网页 UI 组件，生成代码。 | 327 |
| dmMiniPlayer | [apades/dmMiniPlayer](https://github.com/apades/dmMiniPlayer) | 浏览器扩展 | TypeScript | 431 | 是 | 开源的浏览器插件，在视频播放的画中画窗口里，配置进度条、音量等功能。 | 327 |
| Peek Pop | [u-Sir/peek-pop](https://github.com/u-Sir/peek-pop) | 浏览器扩展 | JavaScript | 428 | 是 | 开源的浏览器插件，鼠标指向某个链接时，弹出一个窗口，可以预览该链接。 | 363 |
| DeepSeek AI 浏览器插件 | [DeepLifeStudio/DeepSeekAI](https://github.com/DeepLifeStudio/DeepSeekAI) | 浏览器扩展 | JavaScript | 409 | 是 | 开源的浏览器插件，直接在网页上与 DeepSeek 大模型互动，获取选中文本的总结或解答。 | 333 |
| Google Images Restored | [fanfare/googleimagesrestored](https://github.com/fanfare/googleimagesrestored) | 浏览器扩展 | JavaScript | 372 | 是 | Chrome 浏览器插件，可以将“谷歌图片搜索”恢复成改版前的样子，并且加上了“打开图片”按钮。（已归档） | 143 |
| stop-mess-around | [OBKoro1/stop-mess-around](https://github.com/OBKoro1/stop-mess-around) | 浏览器扩展 | Vue | 366 | 是 | 一个浏览器插件，减少摸鱼的时间和频率。打开插件后，一旦访问指定的消磨时间的网址，它就会自动统计浏览时间，达到门槛值就会弹出提醒。 | 201 |
| Acid Tabs | [jdhayford/acid-tabs-extension](https://github.com/jdhayford/acid-tabs-extension) | 浏览器扩展 | JavaScript | 337 | 是 | 一个 Chrome 浏览器插件，可以自定义分组规则，对标签页进行分组折叠。 | 167 |
| AutoMouser | [InverseUI/InverseUI-Recorder](https://github.com/InverseUI/InverseUI-Recorder) | 浏览器扩展 | JavaScript | 332 | 是 | 开源的 Chrome 浏览器插件，将鼠标操作通过 AI 转为 Selenium Python 脚本，需要 OpenAI key。（已迁移至 InverseUI/InverseUI-Recorder） | 332 |
| Bookmarks Artist | [liujuntao123/bookmarks-artist](https://github.com/liujuntao123/bookmarks-artist) | 浏览器扩展 | JavaScript | 319 | 是 | 开源的 Chrome 浏览器插件，提供一个查看浏览器书签的全新界面。 | 323 |
| Best Cookier | [Dolov/chrome-best-cookier](https://github.com/Dolov/chrome-best-cookier) | 浏览器扩展 | TypeScript | 300 | 是 | 一个浏览器插件，提供 Cookie 管理器，可以方便地编辑、查找、监控、导出 Cookie。 | 303 |
| Mouse Gestures | [Chance-fyi/mouse-gestures](https://github.com/Chance-fyi/mouse-gestures) | 浏览器扩展 | TypeScript | 272 | 是 | 开源的 Chrome 浏览器插件，使用鼠标滑动轨迹，完成各种浏览器操作。 | 383 |
| Multi-Row Tabs | [hezhizheng/multi-row-tabs](https://github.com/hezhizheng/multi-row-tabs) | 浏览器扩展 | JavaScript | 272 | 是 | 这个 Chrome 插件以多行平铺的形式，显示当前窗口的所有标签页。 | 410 |
| EpubPress | [sunxen/EpubPressX](https://github.com/sunxen/EpubPressX) | 浏览器扩展 | JavaScript | 257 | 是 | Chrome 浏览器插件，可以将打开的多个网页制作成一本 epub 电子书。 | 279 |
| ICP Query | [yuedanlabs/icp-query-extension](https://github.com/yuedanlabs/icp-query-extension) | 浏览器扩展 | Svelte | 254 | 否 | 开源的 Chrome 浏览器插件，显示网站 ICP 备案、Whois、DNS、服务器位置及运营商信息。 | 261 |
| Same Page 2 | [Same-Page/client](https://github.com/Same-Page/client) | 浏览器扩展 | JavaScript | 248 | 是 | Chrome 浏览器插件，让浏览同一个网页的访问者互联聊天，源码在 GitHub。（已迁移至 Same-Page/client） | 87 |
| to-userscript | [Explosion-Scratch/to-userscript](https://github.com/Explosion-Scratch/to-userscript) | 浏览器扩展 | JavaScript | 247 | 否 | 一个命令行工具，可以将浏览器插件转成 userscript，方便移植。 | 354 |
| XApi | [lustan/XApi](https://github.com/lustan/XApi) | 浏览器扩展 | TypeScript | 225 | 是 | 开源的 Chrome 浏览器插件，自动捕获当前网页的 Fetch 与 XHR 网络请求，支持改写 Cookie、Origin、Referer 字段，方便开发调试。 | 380 |
| Tab-Manager-v2 | [xcv58/Tab-Manager-v2](https://github.com/xcv58/Tab-Manager-v2) | 浏览器扩展 | TypeScript | 224 | 是 | 开源的 Chrome 浏览器插件，用来批量管理浏览器打开的网页标签。这里还有一个类似的插件 SmallTab。 | 62 |
| React1s | [aaamoon/react1s](https://github.com/aaamoon/react1s) | 浏览器扩展 | TypeScript | 223 | 是 | 浏览器插件，本地开发 React 项目时，点击页面元素，就会跳转到编辑器的对应组件位置。 | 262 |
| Smart TOC | [lcomplete/smart-toc](https://github.com/lcomplete/smart-toc) | 浏览器扩展 | TypeScript | 222 | 是 | 一个开源的浏览器插件，自动为网页内容生成目录，便于浏览与跳转。 | 200 |
| SlideNote | [maoruibin/SlideNote](https://github.com/maoruibin/SlideNote) | 浏览器扩展 | JavaScript | 213 | 是 | 开源的 Chrome 浏览器插件，在侧边栏做笔记，支持跨设备自动同步。 | 381 |
| Chrome-macOS-Screen-Saver-Tab | [jason5ng32/Macify](https://github.com/jason5ng32/Macify) | 浏览器扩展 | Svelte | 189 | 是 | Chrome/Edge 浏览器插件，让空白标签页显示 macOS 的 4K 航拍屏保视频，就像真屏保一样。（已迁移至 jason5ng32/Macify） | 280 |
| GitHubX | [riskers/GithubX](https://github.com/riskers/GithubX) | 浏览器扩展 | TypeScript | 186 | 是 | 一个浏览器插件，用来对你在 GitHub 上打星的项目，进行分类管理，因为 GitHub 官方不提供自定义分类，很难找某个收藏的项目。（已迁移至 riskers/GithubX） | 205 |
| network-plus | [clearstudio/network-plus](https://github.com/clearstudio/network-plus) | 浏览器扩展 | Vue | 178 | 是 | 一款浏览器插件，可以修改浏览器发出的网络请求，相当于简易版的 Postman。（已归档） | 111 |
| nonstop | [yuxiaoy1/nonstop](https://github.com/yuxiaoy1/nonstop) | 浏览器扩展 | JavaScript | 175 | 是 | 一个浏览器插件，可以规避知乎、微博、简书上面的外部链接跳转的确认页面，自动跳转到外部网址。 | 137 |
| pronounce | [tryhardfifi/pronounce](https://github.com/tryhardfifi/pronounce) | 浏览器扩展 | JavaScript | 173 | 是 | 一个开源的浏览器插件，只要双击网页上的单词，就能听到这个词的发音，支持各种语言。（已迁移至 tryhardfifi/pronounce） | 138 |
| Speech Speed | [ywong137/speech-speed](https://github.com/ywong137/speech-speed) | 浏览器扩展 | JavaScript | 169 | 是 | 一个很有意思的 Chrome 插件，根据语速调节视频播放速度。如果剧中人说话慢，视频就快速播放，说话快，就慢速播放。 | 389 |
| Abookmark | [pfcao/abookmark](https://github.com/pfcao/abookmark) | 浏览器扩展 | JavaScript | 153 | 是 | 浏览器插件，用来管理书签和 Tab 页。 | 241 |
| 人话翻译器 | [DemoJ/HumanizeText](https://github.com/DemoJ/HumanizeText) | 浏览器扩展 | JavaScript | 151 | 是 | 一个 Chrome 插件，通过 AI 将难懂的中文翻译成好懂的中文。 | 341 |
| Blob Downloader | [aeroxy/blob-downloader](https://github.com/aeroxy/blob-downloader) | 浏览器扩展 | TypeScript | 149 | 是 | Chrome 浏览器插件，用来将网页的 blob 链接后面的视频和文件导出下载。 | 411 |
| Overgrown | [charliegerard/Overgrown](https://github.com/charliegerard/Overgrown) | 浏览器扩展 | JavaScript | 144 | 是 | 这个浏览器插件会让闲置的网页长满藤蔓，再次浏览页面的时候，需要用鼠标砍断藤蔓，参见介绍文章。 | 417 |
| lingo link | [chengfengfengwang/lingo-link](https://github.com/chengfengfengwang/lingo-link) | 浏览器扩展 | TypeScript | 137 | 是 | 一个开源的浏览器插件，支持划词翻译、AI 翻译、生词标记。 | 305 |
| drinkNow | [sologgfun/drinkNow](https://github.com/sologgfun/drinkNow) | 浏览器扩展 | HTML | 133 | 是 | Chrome 浏览器插件。每过一段时候，就会弹出一只小鸭子，提醒你要喝水。 | 76 |
| Code Block Beautifier | [haixiangyan/codeblock-beautifier](https://github.com/haixiangyan/codeblock-beautifier) | 浏览器扩展 | CSS | 126 | 是 | Chrome 浏览器插件，用在那些没做代码高亮的网站，具有代码高亮效果。（已迁移至 haixiangyan/codeblock-beautifier） | 63 |
| dimmer | [liang7hi/dimmer](https://github.com/liang7hi/dimmer) | 浏览器扩展 | TypeScript | 121 | 是 | 开源的 Chrome 浏览器插件，暗黑模式一键切换。（已迁移至 liang7hi/dimmer） | 325 |
| CBox | [jokimina/cbox-chrome-extension](https://github.com/jokimina/cbox-chrome-extension) | 浏览器扩展 | TypeScript | 105 | 是 | Chrome 浏览器插件，通过快捷键唤起一个弹窗，执行各种操作（搜索、浏览历史、跳转标签）。 | 283 |
| Auto Clipboard | [wangmeijian/auto_clipboard](https://github.com/wangmeijian/auto_clipboard) | 浏览器扩展 | JavaScript | 91 | 是 | 开源的 Chrome 浏览器插件，只要选中文本，就自动复制到系统粘贴板。 | 216 |
| DNS-Splitter | [mycoco/DNS-Splitter](https://github.com/mycoco/DNS-Splitter) | 浏览器扩展 | 未知 | 90 | 是 | 一个浏览器插件，可以根据域名或 IP 地址，实现 DNS 分流。 | 344 |
| Easy GitHub 2FA authentication | [Dolov/chrome-2fa-auth](https://github.com/Dolov/chrome-2fa-auth) | 浏览器扩展 | TypeScript | 88 | 是 | 一款开源的浏览器插件，自动填写 GitHub 双因素认证的验证码。（已迁移至 Dolov/chrome-2fa-auth） | 298 |
| Pip-Helper | [yaolifeng0629/Pip-Helper](https://github.com/yaolifeng0629/Pip-Helper) | 浏览器扩展 | TypeScript | 86 | 是 | 开源的浏览器插件，为主流视频网站提供画中画播放功能。关闭浏览器，画中画窗口依然打开。 | 355 |
| PopTranslate | [wa008/PopTranslate](https://github.com/wa008/PopTranslate) | 浏览器扩展 | JavaScript | 79 | 是 | 一个 Chrome 浏览器插件，选中文字后，直接将翻译显示在右上角的弹窗，不需要点击按钮。 | 318 |
| PPz's chrome filter | [ppz-pro/chrome-filter](https://github.com/ppz-pro/chrome-filter) | 浏览器扩展 | JavaScript | 71 | 是 | 一个极简的 Chrome 插件，让页面变为暗模式，只有11行 JS，可以用作入门示例。 | 279 |
| up-mode-extension | [cunzaizhuyi/up-mode-extension](https://github.com/cunzaizhuyi/up-mode-extension) | 浏览器扩展 | TypeScript | 70 | 是 | 一个 Chrome 浏览器插件，可以在截屏或录制视屏时，隐藏地址栏的浏览器插件图标。 | 317 |
| 豆瓣图书馆查询助手 | [wyj0605/douban_library](https://github.com/wyj0605/douban_library) | 浏览器扩展 | JavaScript | 70 | 是 | 一款浏览器插件，在豆瓣读书页面上，查看该书在指定图书馆的藏书情况。 | 299 |
| Kahuna | [hummingme/kahuna](https://github.com/hummingme/kahuna) | 浏览器扩展 | TypeScript | 63 | 否 | 浏览器插件，用来管理浏览器内置 indexedDB 数据库，如果当前网页使用了 indexedDB，也会自动提示。 | 425 |
| 划词二维码 | [tanghuibo/qrcode-chrome-plugin](https://github.com/tanghuibo/qrcode-chrome-plugin) | 浏览器扩展 | Vue | 50 | 是 | Chrome 浏览器插件，为选中的文字生成二维码，可以用来为网页提到的网址生成二维码。（已迁移至 tanghuibo/qrcode-chrome-plugin） | 86 |
| scscmsMusic | [scscms/scscmsMusic](https://github.com/scscms/scscmsMusic) | 浏览器扩展 | JavaScript | 34 | 是 | 一个 Chrome 浏览器扩展，用来听歌，支持远程音乐和播放列表。 | 55 |
| GitHub Custom Notifier | [qiweiii/github-custom-notifier](https://github.com/qiweiii/github-custom-notifier) | 浏览器扩展 | TypeScript | 21 | 是 | 一个开源的浏览器插件，用来监听 GitHub 官方没有提供的一些事件（比如创建 label），事件发生时，浏览器就会发送通知。 | 296 |
| OnChrome | [g3rv4/OnChrome](https://github.com/g3rv4/OnChrome) | 浏览器扩展 | C# | 20 | 是 | 有些人不喜欢 Chrome 浏览器，选择使用 Firefox，但是某些网站只能用 Chrome 访问。这个浏览器扩展，可以让你用 Firefox 访问这些网站时，自动唤起 C... | 64 |
| AutoSwitchTranslate | [wa008/AutoSwitchTranslate](https://github.com/wa008/AutoSwitchTranslate) | 浏览器扩展 | JavaScript | 16 | 是 | 一个开源的 Chrome 插件，根据用户输入的语言，自动在谷歌翻译的页面上，切换中译英或英译中。 | 337 |
| OpenAPI DevTools | [AndrewWalsh/openapi-devtools](https://github.com/AndrewWalsh/openapi-devtools) | 浏览器扩展 | 未知 | 未知 | 是 | 一个 Chrome 插件，可根据网络请求实时生成 OpenAPI 规范的 API 描述。（仓库不可访问） | 345 |
| TabX | [Developer27149/tabX](https://github.com/Developer27149/tabX) | 浏览器扩展 | 未知 | 未知 | 是 | 一个 Chrome 插件，用来管理 Tab 页。（仓库不可访问） | 270 |
| FP-Glossary | [OlleLinderos/FP-Glossary](https://github.com/OlleLinderos/FP-Glossary) | 浏览器扩展 | 未知 | 未知 | 是 | 一个 Chrome 浏览器插件，每次打开一个空白页，会显示一个函数式编程的概念。（仓库不可访问） | 45 |
| Read Something | [ReadSomething/ReadSomething](https://github.com/ReadSomething/ReadSomething) | 浏览器扩展 | 未知 | 未知 | 是 | 一个开源的 Chrome 插件，可以将网页转成阅读模式，并且内置了 AI 总结、翻译、Mardown 转换等功能。（仓库不可访问） | 257 |
| Sci Hub Injector | [rickwierenga/sci-hub-injector](https://github.com/rickwierenga/sci-hub-injector) | 浏览器扩展 | 未知 | 未知 | 是 | 一个浏览器插件，可以在国外著名的论文网站上（比如 PubMed、Nature 等等），插入某篇论文对应的 SciHub 链接。它的代码很简单，可以用来学习如何写浏览器插件。（仓库不可访问） | 201 |

## 开发库/框架

| 名称 | GitHub | 工具类型 | 开发语言 | star 数 | 是否纯前端 | 简介 | 来源期号 |
| --- | --- | --- | --- | ---: | --- | --- | --- |
| Browser-Use | [browser-use/browser-use](https://github.com/browser-use/browser-use) | 开发库/框架 | Python | 124329 | 待确认 | 一个 Python 库，可以通过 AI 模型，完成浏览器自动化。（已迁移至 browser-use/browser-use） | 324 |
| Material-UI | [mui/material-ui](https://github.com/mui/material-ui) | 开发库/框架 | JavaScript | 99575 | 是 | 大家知道，谷歌的材质化组件（Material Design）是 Angular 专用的。社区维护的 React 移植版Material-UI，今天发布 1.0 版，已经完全可...（已迁移至 mui/material-ui） | 7 |
| strapi | [strapi/strapi](https://github.com/strapi/strapi) | 开发库/框架 | TypeScript | 73654 | 是 | 一个 Node 的图形界面的 API 生成框架。 | 36 |
| Astro | [withastro/astro](https://github.com/withastro/astro) | 开发库/框架 | TypeScript | 64888 | 是 | 一个前端构建工具，构建出来的页面使用最少 的 JS，尽量是纯的 HTML 和 CSS 代码，大大提高页面的加载速度。实在必需的 JS 脚本，只有用到时才会动态加载。（已迁移至 withastro/astro） | 164 |
| Slidev | [slidevjs/slidev](https://github.com/slidevjs/slidev) | 开发库/框架 | TypeScript | 49930 | 是 | 这个工具使用 Markdown 格式编写 PPT 幻灯片，功能较多。 | 160 |
| day.js | [iamkun/dayjs](https://github.com/iamkun/dayjs) | 开发库/框架 | JavaScript | 48610 | 是 | 一个 2KB 的 JS 日期时间库，和 Moment.js 的 API 设计保持完全一样. 如果您曾经用过 Moment.js, 那么您已经知道如何使用 Day.js。 | 49 |
| Prisma | [prisma/orm](https://github.com/prisma/orm) | 开发库/框架 | TypeScript | 47756 | 否 | Node.js 和 TypeScript 的 ORM 库，还提供了单独的查看数据库的 GUI 程序（上图）。（已迁移至 prisma/orm） | 149 |
| lossless-cut | [mifi/lossless-cut](https://github.com/mifi/lossless-cut) | 开发库/框架 | TypeScript | 47568 | 是 | 一个开源项目，为视频工具库 ffmpeg 开发一个图形界面 GUI。 | 102、319 |
| React Hooks Form | [react-hook-form/react-hook-form](https://github.com/react-hook-form/react-hook-form) | 开发库/框架 | TypeScript | 44965 | 是 | 这是一个 React 表单库，基于 React Hooks，看上去代码相当简洁，star 也很高，也许以后可以摆脱那些笨重的表单组件了。 | 82 |
| Manim | [ManimCommunity/manim](https://github.com/ManimCommunity/manim) | 开发库/框架 | Python | 44883 | 待确认 | 一个用来生成数学动画视频（比如绘制函数）的 Python 库。 | 153 |
| Tabler | [tabler/tabler](https://github.com/tabler/tabler) | 开发库/框架 | TypeScript | 42313 | 是 | 一个基于 Bootstrap4 的面板（dashboard）组件库。 | 1、244 |
| Mattermost | [mattermost/mattermost](https://github.com/mattermost/mattermost) | 开发库/框架 | TypeScript | 39947 | 是 | 团队协作工具 Slack 的开源替代品。（已迁移至 mattermost/mattermost） | 63 |
| React Flow | [xyflow/xyflow](https://github.com/xyflow/xyflow) | 开发库/框架 | TypeScript | 39493 | 是 | 一个基于 React 的库，用来制作功能强大的、可交互、可编辑的节点图工具。（已迁移至 xyflow/xyflow） | 157 |
| Directus | [directus/directus](https://github.com/directus/directus) | 开发库/框架 | TypeScript | 39464 | 否 | 这个工具运行在各种数据库之上，自动为数据库生成 REST + GraphQL API，使得它们可以网络访问操作，并自带一个 Web 仪表盘。 | 261 |
| tiptap | [ueberdosis/tiptap](https://github.com/ueberdosis/tiptap) | 开发库/框架 | TypeScript | 39386 | 是 | 一个轻量级的富文本编辑器。 | 130 |
| tesseract.js | [naptha/tesseract.js](https://github.com/naptha/tesseract.js) | 开发库/框架 | JavaScript | 38919 | 是 | 一个可以完成 62 种语言 OCR （光学识别）的 JS 库。 | 62、93 |
| Fastify | [fastify/fastify](https://github.com/fastify/fastify) | 开发库/框架 | JavaScript | 37567 | 是 | 一个比 Node.js 原生的 HTTP 处理更快的 Web 框架。 | 70 |
| fullPage.js | [alvarotrigo/fullPage.js](https://github.com/alvarotrigo/fullPage.js) | 开发库/框架 | JavaScript | 35335 | 是 | 有的网页每次滚动就是一屏，fullPage.js 就是制作这种效果的一个 JS 库。 | 28 |
| formik | [jaredpalmer/formik](https://github.com/jaredpalmer/formik) | 开发库/框架 | TypeScript | 34284 | 是 | React 的表单组件，目标是提供一个最小的 API，方便用户扩展。 | 73 |
| react-beautiful-dnd | [atlassian/react-beautiful-dnd](https://github.com/atlassian/react-beautiful-dnd) | 开发库/框架 | JavaScript | 33852 | 是 | Atlassian 公司推出的 React 拖放操作的库。（已归档） | 13 |
| Hono | [honojs/hono](https://github.com/honojs/hono) | 开发库/框架 | TypeScript | 33632 | 是 | 一个 Node.js 的轻量级 Web 框架，专注于边缘节点的使用场景。 | 297 |
| go-zero | [zeromicro/go-zero](https://github.com/zeromicro/go-zero) | 开发库/框架 | Go | 33488 | 待确认 | 一个国产的 web 和 rpc 微服务框架，含极简的 API 定义和生成工具 goctl，可以根据定义的 api 文件一键生成各语言的调用代码。（已迁移至 zeromicro/go-zero） | 123、140 |
| go-zero | [zeromicro/go-zero](https://github.com/zeromicro/go-zero) | 开发库/框架 | Go | 33488 | 待确认 | Go 语言的微服务框架，内置丰富的微服务能力，可以很方便地将 Go 脚本架设成服务。 | 209 |
| uppy | [transloadit/uppy](https://github.com/transloadit/uppy) | 开发库/框架 | TypeScript | 31128 | 是 | 一个文件上传的 JS 库。 | 60 |
| MusicFree | [maotoumao/MusicFree](https://github.com/maotoumao/MusicFree) | 开发库/框架 | TypeScript | 30441 | 是 | 一个开源的安卓平台免费音乐播放器，使用 React Native 编写，支持自定义插件。 | 226 |
| plyr | [sampotts/plyr](https://github.com/sampotts/plyr) | 开发库/框架 | JavaScript | 29955 | 是 | 一个前端 HTML5 的视频/音频播放器，特点是简单易用，定制性好。 | 72 |
| Page Agent | [alibaba/page-agent](https://github.com/alibaba/page-agent) | 开发库/框架 | TypeScript | 29814 | 是 | 只要在网页插入这个 JS 库，就可以使用自然语言操作页面，比如“点击导航栏的文档链接，总结其内容”。 | 388 |
| Reflex | [reflex-dev/reflex](https://github.com/reflex-dev/reflex) | 开发库/框架 | Python | 29127 | 待确认 | 一个 Python 语言的前端 UI 框架，适合不想用 JavaScript 写前端网页的 Python 程序员。 | 272 |
| fingerprint.js | [fingerprintjs/fingerprintjs](https://github.com/fingerprintjs/fingerprintjs) | 开发库/框架 | TypeScript | 29047 | 是 | 一个在浏览器生成用户指纹的 JS 库，可以识别用户，不使用 Cookie。（已迁移至 fingerprintjs/fingerprintjs） | 86 |
| react-table | [TanStack/table](https://github.com/TanStack/table) | 开发库/框架 | TypeScript | 28857 | 是 | React 的表格组件库，新的 7.0 版完全采用 Hooks 设计。（已迁移至 TanStack/table） | 118 |
| nanoid | [ai/nanoid](https://github.com/ai/nanoid) | 开发库/框架 | JavaScript | 27148 | 是 | 一个极小的 uuid 生成的 JS 库。 | 81 |
| github1s | [conwnet/github1s](https://github.com/conwnet/github1s) | 开发库/框架 | TypeScript | 23322 | 是 | 只要在 GitHub 仓库域名后面加上`1s`，比如`github1s.com/facebook/react`，就能在浏览器里面使用 VS Code 环境，浏览这个仓库的代码。 | 147 |
| Docmost | [docmost/docmost](https://github.com/docmost/docmost) | 开发库/框架 | TypeScript | 22740 | 是 | 一个基于浏览器的维基和文档工具，Confluence 和 Notion 替代品。 | 322 |
| Teable | [teableio/teable](https://github.com/teableio/teable) | 开发库/框架 | TypeScript | 22131 | 否 | 开源的 Airtable 替代品，无代码搭建数据库应用，建立在 PostgreSQL 之上，界面友好、响应快速。 | 298 |
| Jina | [jina-ai/serve](https://github.com/jina-ai/serve) | 开发库/框架 | Python | 21843 | 待确认 | 一个基于 Python 的框架，用于构建神经搜索系统，针对图像、音频、视频等进行搜索，比如口红搜索（寻找适合某张人脸照片的口红）。（已归档；已迁移至 jina-ai/serve） | 219 |
| Rough.js | [rough-stuff/rough](https://github.com/rough-stuff/rough) | 开发库/框架 | HTML | 21688 | 是 | 生成手绘风格图片的 JS 库。（已迁移至 rough-stuff/rough） | 75 |
| rrweb | [rrweb-io/rrweb](https://github.com/rrweb-io/rrweb) | 开发库/框架 | TypeScript | 20580 | 是 | 一个可以录制网页操作的 JS 库，不是录制成视频，而是将用户的每一个操作，录制成可复现的脚本。 | 45 |
| mpvue | [Meituan-Dianping/mpvue](https://github.com/Meituan-Dianping/mpvue) | 开发库/框架 | JavaScript | 20183 | 是 | 基于 Vue.js 的小程序开发框架，美团点评出品。这里有一篇教程，以及用它开发的 Unsplash 小程序。 | 57 |
| 富文本编辑器 Trix | [basecamp/trix](https://github.com/basecamp/trix) | 开发库/框架 | JavaScript | 20024 | 是 | Rails 框架的创造者 Basecamp 公司，开发了一个富文本编辑器 Trix，发布1.0版了。 | 26 |
| cleave.js | [nosir/cleave.js](https://github.com/nosir/cleave.js) | 开发库/框架 | JavaScript | 17814 | 是 | 一个对输入框中用户输入的内容，进行格式化的 JS 库。 | 54 |
| Pico.css | [picocss/pico](https://github.com/picocss/pico) | 开发库/框架 | CSS | 16784 | 是 | 一个极小化的 CSS 框架，只有 8KB，优雅简单，功能也不弱。（已归档） | 191 |
| Scalar API Reference | [scalar/scalar](https://github.com/scalar/scalar) | 开发库/框架 | TypeScript | 16600 | 是 | 一个开源工具，将 Swagger/OpenAPI 文件转成互动式 API 文档。 | 282 |
| zxcvbn | [dropbox/zxcvbn](https://github.com/dropbox/zxcvbn) | 开发库/框架 | CoffeeScript | 16106 | 待确认 | 评估密码强度的 JS 库，强度越强，密码越不容易破解。 | 29 |
| Midscene.js | [web-infra-dev/midscene](https://github.com/web-infra-dev/midscene) | 开发库/框架 | TypeScript | 16080 | 是 | AI 驱动的网页 UI 自动化测试框架，通过文字描述，生成 UI 测试用例。 | 330 |
| PyGWalker | [Kanaries/pygwalker](https://github.com/Kanaries/pygwalker) | 开发库/框架 | Python | 16018 | 待确认 | 一个 Python 库，将 Pandas 数据帧（DataFrame）转成 Tableau 式的数据可视化互动界面。 | 250 |
| MoviePy | [Zulko/moviepy](https://github.com/Zulko/moviepy) | 开发库/框架 | Python | 15423 | 待确认 | 一个视频编辑的 Python 库，可以方便地编写脚本，进行各种视频操作，基于 ffmpeg。 | 169 |
| Tone.js | [Tonejs/Tone.js](https://github.com/Tonejs/Tone.js) | 开发库/框架 | TypeScript | 15158 | 是 | 一个使用 Web Audio API 在浏览器创建交互式音乐的框架。 | 73 |
| AR Cut & Paste | [cyrildiagne/ar-cutpaste](https://github.com/cyrildiagne/ar-cutpaste) | 开发库/框架 | TypeScript | 14539 | 是 | <iframe frameborder="0" src="https://v.qq.com/txp/iframe/player.html?vid=c0961u250bv" a... | 107 |
| Satori | [vercel/satori](https://github.com/vercel/satori) | 开发库/框架 | TypeScript | 14327 | 是 | 这个 JS 库可以把 HTML 和 CSS 代码转为 SVG 图形，很适合为组件生成缩略图。 | 236 |
| auto-animate | [formkit/auto-animate](https://github.com/formkit/auto-animate) | 开发库/框架 | TypeScript | 14030 | 是 | 一个网页动画库，可以为网页应用添加平滑的过渡，支持各种主流框架。 | 268 |
| 微信 Markdown 编辑器 | [doocs/md](https://github.com/doocs/md) | 开发库/框架 | TypeScript | 13673 | 是 | 一款个微信公号文章的的编辑器，可以将 Markdown 编辑器，基于 wechat-format ，开放了一些可定制项目格式转为富文本格式，再贴到微信编辑器。 | 92、134 |
| canvas-confetti | [catdad/canvas-confetti](https://github.com/catdad/canvas-confetti) | 开发库/框架 | JavaScript | 12889 | 是 | 在网页上抛洒五彩纸屑的 JS 库。 | 311 |
| d2-admin | [d2-projects/d2-admin](https://github.com/d2-projects/d2-admin) | 开发库/框架 | JavaScript | 12597 | 是 | 一个企业中后台产品的前端集成方案。 | 76 |
| ColorUI | [weilanwl/coloruicss](https://github.com/weilanwl/coloruicss) | 开发库/框架 | Vue | 12356 | 是 | 专用于微信小程序的 UI 组件库，纯 CSS 组件。（已迁移至 weilanwl/coloruicss） | 54 |
| retejs | [retejs/rete](https://github.com/retejs/rete) | 开发库/框架 | TypeScript | 12341 | 是 | 可视化编程的 JavaScript 框架。 | 27、98 |
| Zerox OCR | [getomni-ai/zerox](https://github.com/getomni-ai/zerox) | 开发库/框架 | TypeScript | 12252 | 是 | 一个 JS/Python 库，使用 OpenAI 对 PDF 文件进行文字识别。 | 319 |
| mdx-deck | [jxnblk/mdx-deck](https://github.com/jxnblk/mdx-deck) | 开发库/框架 | JavaScript | 11494 | 是 | 用于将 Markdown 文件转为幻灯片，并在独立窗口播放的工具。 | 18 |
| quicklink | [GoogleChromeLabs/quicklink](https://github.com/GoogleChromeLabs/quicklink) | 开发库/框架 | JavaScript | 11313 | 是 | Chrome 浏览器团队推出的一个 JS 库，可以加快打开链接的速度。 它的仓库主页有详细的原理解释，写得非常好，我觉得比这个库本身还有价值。 | 233 |
| TEN Agent | [TEN-framework/ten-framework](https://github.com/TEN-framework/ten-framework) | 开发库/框架 | Python | 11287 | 待确认 | 一个 AI 的工具框架，快速打造语音相关的 AI 应用。（已迁移至 TEN-framework/ten-framework） | 337 |
| jira_clone | [oldboyxx/jira_clone](https://github.com/oldboyxx/jira_clone) | 开发库/框架 | JavaScript | 11052 | 是 | 使用 React + Node.js 写的项目管理工具 Jira 的克隆。 | 99 |
| libui | [andlabs/libui](https://github.com/andlabs/libui) | 开发库/框架 | C | 10889 | 待确认 | 一个使用 C 语言写的 UI 组件库，具有很好的跨平台性，可以在不同的平台上获得相同的图形界面。 | 7 |
| wired-elements | [rough-stuff/wired-elements](https://github.com/rough-stuff/wired-elements) | 开发库/框架 | TypeScript | 10869 | 是 | 一个有手绘效果的网页组件库。但是，真正特别之处在于它的底层是 Web components，让我们看到了除了React/Vue之外，还有其他的路。（已迁移至 rough-stuff/wired-elements） | 9 |
| Spectrum | [withspectrum/spectrum](https://github.com/withspectrum/spectrum) | 开发库/框架 | JavaScript | 10801 | 是 | 开源的社区软件，形式非常新颖美观。（已归档） | 1 |
| chroma.js | [gka/chroma.js](https://github.com/gka/chroma.js) | 开发库/框架 | JavaScript | 10645 | 是 | 一个处理颜色的 JS 库。 | 18 |
| FilePizza | [kern/filepizza](https://github.com/kern/filepizza) | 开发库/框架 | TypeScript | 10325 | 是 | 在浏览器里“点对点”传送文件的开源工具。 | 342 |
| nodeppt | [ksky521/nodeppt](https://github.com/ksky521/nodeppt) | 开发库/框架 | JavaScript | 10318 | 是 | 将 Markdown 文档转成幻灯片，在浏览器演示的工具。（已归档） | 65 |
| pydub | [jiaaro/pydub](https://github.com/jiaaro/pydub) | 开发库/框架 | Python | 9812 | 待确认 | 可以编辑、修改各种音频文件的 Python 库。 | 34 |
| uncss | [uncss/uncss](https://github.com/uncss/uncss) | 开发库/框架 | JavaScript | 9373 | 是 | 去除样式表里面没有用到的 CSS 规则的工具。 | 49 |
| HeyForm | [heyform/heyform](https://github.com/heyform/heyform) | 开发库/框架 | TypeScript | 9126 | 是 | 一个开源的表单生成器，创建调查、问卷、投票等，可以不编写一行代码。 | 296 |
| Arrow | [arrow-py/arrow](https://github.com/arrow-py/arrow) | 开发库/框架 | Python | 9055 | 待确认 | 一个 Python 的日期时间库，借鉴了 moment.js 的 API 设计。 | 151 |
| htm | [developit/htm](https://github.com/developit/htm) | 开发库/框架 | JavaScript | 9046 | 是 | JSX 语法必须使用 Babel 才能编译，现在 preact 的作者出手了，写了一个模板函数。只要把 JSX 写成模板字符串，就可以摆脱 Babel 了。 | 37 |
| OpenResume | [xitanggg/open-resume](https://github.com/xitanggg/open-resume) | 开发库/框架 | TypeScript | 9033 | 是 | 一个开源的简历生成器，还支持将现有的简历导入。 | 267 |
| foliate | [johnfactotum/foliate](https://github.com/johnfactotum/foliate) | 开发库/框架 | JavaScript | 8947 | 否 | 一个使用 GTK 图形框架的 Epub 桌面阅读器，只支持 Linux 系统。 | 68、310 |
| pose-animator | [yemount/pose-animator](https://github.com/yemount/pose-animator) | 开发库/框架 | JavaScript | 8851 | 是 | 一个浏览器 JS 库，通过摄像头，实时捕捉用户的动作，生成 2D 动画。 | 109 |
| craft.js | [prevwong/craft.js](https://github.com/prevwong/craft.js) | 开发库/框架 | TypeScript | 8767 | 是 | 一个可以通过拖拽生成 React 应用的可视化框架。 | 96 |
| RSUITE | [rsuite/rsuite](https://github.com/rsuite/rsuite) | 开发库/框架 | TypeScript | 8701 | 是 | 一个国产的 React 组件库。 > RSUITE（React Suite）是一套用于企业系统产品的 React 组件库。由 HYPERS 前端团队和 UX 团队共同构建，主... | 2 |
| water.css | [kognise/water.css](https://github.com/kognise/water.css) | 开发库/框架 | CSS | 8658 | 是 | 一个极小化的 CSS 框架，用来快速为网页加上简单样式，特别是不必使用任何 class。 | 57 |
| GoJS | [NorthwoodsSoftware/GoJS](https://github.com/NorthwoodsSoftware/GoJS) | 开发库/框架 | JavaScript | 8520 | 是 | GoJS 是一个功能丰富的 JS 库，用于在浏览器上实现自定义交互式图表和复杂的可视化图表。 | 33 |
| snapDOM | [zumerlab/snapdom](https://github.com/zumerlab/snapdom) | 开发库/框架 | JavaScript | 8285 | 是 | 一个 JS 库，生成指定的 DOM 节点的截图。 | 360 |
| PyQt-Fluent-Widgets | [zhiyiYo/PyQt-Fluent-Widgets](https://github.com/zhiyiYo/PyQt-Fluent-Widgets) | 开发库/框架 | Python | 8196 | 待确认 | Python 图形界面框架 PyQt 的组件库。 | 254 |
| Geeker Admin | [HalseySpicy/Geeker-Admin](https://github.com/HalseySpicy/Geeker-Admin) | 开发库/框架 | Vue | 8103 | 是 | 一款基于 Vue3 的后台管理系统。 | 206 |
| vue-fabric-editor | [ikuaitu/vue-fabric-editor](https://github.com/ikuaitu/vue-fabric-editor) | 开发库/框架 | Vue | 8019 | 是 | 开源的、基于 fabric.js 和 Vue 的图片编辑器，可自定义字体、素材、设计模板。（已迁移至 ikuaitu/vue-fabric-editor） | 227 |
| octokit.js | [octokit/octokit.js](https://github.com/octokit/octokit.js) | 开发库/框架 | TypeScript | 7887 | 是 | 一个 GitHub API 的 JS 包装库，全部封装好了，可以更方便地操作 GitHub。 | 161 |
| tabulator | [tabulator-tables/tabulator](https://github.com/tabulator-tables/tabulator) | 开发库/框架 | JavaScript | 7843 | 是 | 一个生成网页互动表格的 JS 库，提供很多功能。（已迁移至 tabulator-tables/tabulator） | 39 |
| Midway Serverless | [midwayjs/midway](https://github.com/midwayjs/midway) | 开发库/框架 | TypeScript | 7754 | 是 | 阿里发布的 Node.js 的 Serverless 框架，帮助 Node.js 开发人员迁移到云端 Serverless 平台。 | 115 |
| arwes | [arwes/arwes](https://github.com/arwes/arwes) | 开发库/框架 | TypeScript | 7579 | 是 | 一个质量不错的科幻风格 React UI 组件库。（已迁移至 arwes/arwes） | 30 |
| majestic | [Raathigesh/majestic](https://github.com/Raathigesh/majestic) | 开发库/框架 | TypeScript | 7433 | 是 | 一款好用的 Jest 测试框架的图形界面。 | 74 |
| background-removal-js | [imgly/background-removal-js](https://github.com/imgly/background-removal-js) | 开发库/框架 | TypeScript | 7413 | 是 | 一个去除图片背景的 JS 库。 | 268 |
| Sink | [miantiao-me/Sink](https://github.com/miantiao-me/Sink) | 开发库/框架 | TypeScript | 7358 | 是 | 一个基于 Cloudflare 的短链接应用，带有访问统计。（已迁移至 miantiao-me/Sink） | 302 |
| Infographic | [antvis/Infographic](https://github.com/antvis/Infographic) | 开发库/框架 | TypeScript | 7295 | 是 | JS 的数据可视化框架，用于在网页生成各种信息图，内置200多种模板。 | 379 |
| html-to-image | [bubkoo/html-to-image](https://github.com/bubkoo/html-to-image) | 开发库/框架 | TypeScript | 7284 | 是 | 一个网页 JS 库，用于将 DOM 节点转成可以下载的图片，原理是在内存里面使用 canvas 和 SVG 对节点重新渲染一次。 | 170 |
| jexcel | [jspreadsheet/ce](https://github.com/jspreadsheet/ce) | 开发库/框架 | JavaScript | 7258 | 是 | 一个浏览器电子表格的 JS 库，与 Excel 兼容。（已迁移至 jspreadsheet/ce） | 66 |
| Plasmic | [plasmicapp/plasmic](https://github.com/plasmicapp/plasmic) | 开发库/框架 | TypeScript | 7211 | 是 | 一款 React 框架的无代码/低代码开发工具，可视化生成网站和应用程序。 | 306 |
| Pydoll | [autoscrape-labs/pydoll](https://github.com/autoscrape-labs/pydoll) | 开发库/框架 | Python | 7187 | 待确认 | 一个操作浏览器的 Python 库，通过 Chrome DevTools Protocol，实现脚本操作本机的 Chrome 浏览器。 | 352 |
| roughViz.js | [jwilber/roughViz](https://github.com/jwilber/roughViz) | 开发库/框架 | JavaScript | 7180 | 是 | 一个生成手绘风格的网页图表的 JS 库。 | 89 |
| elevator.js | [tholman/elevator.js](https://github.com/tholman/elevator.js) | 开发库/框架 | JavaScript | 6634 | 是 | 一个使得“回到顶部”的网页滚动，具有电梯效果的 JS 库。 | 114 |
| shan-shui-inf | [LingDong-/shan-shui-inf](https://github.com/LingDong-/shan-shui-inf) | 开发库/框架 | HTML | 6574 | 是 | 一个自动生成中国山水画的 JS 实现。 | 111 |
| LaVague | [lavague-ai/LaVague](https://github.com/lavague-ai/LaVague) | 开发库/框架 | Python | 6407 | 待确认 | 一个很有意思的概念产品，使用文字指令来操作网站，比如输入文字“点击按钮”，它就自动点击网页按钮，底层用的是浏览器自动化框架 Selenium。 | 293 |
| code-surfer | [pomber/code-surfer](https://github.com/pomber/code-surfer) | 开发库/框架 | JavaScript | 6363 | 是 | 一个以幻灯片的形式展示源码的工具。 | 87 |
| Lite YouTube Embed | [paulirish/lite-youtube-embed](https://github.com/paulirish/lite-youtube-embed) | 开发库/框架 | HTML | 6359 | 是 | 一个 Web Component 组件，用来快速加载 Youtube 视频，可以从它的源码学习 Web Component 组件的写法。 | 154 |
| kan.ban | [kanbn/kan](https://github.com/kanbn/kan) | 开发库/框架 | TypeScript | 6165 | 是 | 基于 JS 的开源看板应用，Trello 替代品。 | 419 |
| GoGoCode | [thx/gogocode](https://github.com/thx/gogocode) | 开发库/框架 | JavaScript | 6082 | 是 | 一个 JavaScript 代码的 AST 抽象语法树的处理工具，便于方便地转换代码。 | 156 |
| ferret | [MontFerret/ferret](https://github.com/MontFerret/ferret) | 开发库/框架 | Go | 6026 | 待确认 | Go 语言写的 web scraping 工具，主要特点是操作过程是声明式的，非常易写。 | 27 |
| Lepton | [black7375/Firefox-UI-Fix](https://github.com/black7375/Firefox-UI-Fix) | 开发库/框架 | SCSS | 5971 | 是 | 从 Firefox 89 开始，Firefox 采用了新的 UI 设计 Proton。作者认为，这个 UI 总体上是好的，但是有些地方需要调节，从而写了这个工具，对 Prot... | 164 |
| DevOpsGPT | [kuafuai/DevOpsGPT](https://github.com/kuafuai/DevOpsGPT) | 开发库/框架 | HTML | 5971 | 是 | 一个 LLM 应用，根据需求生成开发文档，然后生成软件代码。 | 280 |
| Oat | [knadh/oat](https://github.com/knadh/oat) | 开发库/框架 | CSS | 5766 | 是 | 轻量级的 HTML + CSS + 极简 JS 的语义化 UI 组件库。 | 386 |
| Mall-Cook | [wangyuan389/mall-cook](https://github.com/wangyuan389/mall-cook) | 开发库/框架 | Vue | 5611 | 是 | 一个可视化的商城搭建平台，不用编写代码生成全站，基于 Vue.js 开发。 | 188 |
| Vega-Lite | [vega/vega-lite](https://github.com/vega/vega-lite) | 开发库/框架 | TypeScript | 5596 | 是 | 一个制作互动式图表的 JS 库。 | 132 |
| Bud | [livebud/bud](https://github.com/livebud/bud) | 开发库/框架 | JavaScript | 5582 | 否 | 一个 Go 语言的全栈 Web 框架，用它来写网站的前端和后端，编译成一个二进制可执行文件，放到服务器上就能直接运行，不需要其他文件。 | 214 |
| fusuma | [hiroppy/fusuma](https://github.com/hiroppy/fusuma) | 开发库/框架 | JavaScript | 5352 | 是 | 直接将 Markdown 文档转换生成幻灯片。（已归档） | 12、61 |
| Varlet | [varletjs/varlet](https://github.com/varletjs/varlet) | 开发库/框架 | Vue | 5342 | 是 | Vue3 的 Material Design 移动页面组件库。（已迁移至 varletjs/varlet） | 156 |
| animal-island-ui | [guokaigdg/animal-island-ui](https://github.com/guokaigdg/animal-island-ui) | 开发库/框架 | TypeScript | 5305 | 是 | 《动物森友会》风格的 React UI 组件库。 | 394 |
| autocomplete | [algolia/autocomplete](https://github.com/algolia/autocomplete) | 开发库/框架 | TypeScript | 5272 | 是 | Algolia 公司推出的 JS 库，实现搜索关键字的自动补全。 | 301 |
| EssayKiller | [Turing-Project/WriteGPT](https://github.com/Turing-Project/WriteGPT) | 开发库/框架 | Python | 5262 | 待确认 | 一个 AI 框架，可以自动根据给出的题目（上图），生成中文的命题作文，达到高中生作文的水平。（已迁移至 Turing-Project/WriteGPT） | 165 |
| project-citadel | [JordanKnott/taskcafe](https://github.com/JordanKnott/taskcafe) | 开发库/框架 | TypeScript | 5217 | 是 | 一个开源的看板程序，用于项目管理。（已迁移至 JordanKnott/taskcafe） | 118 |
| LapisCV | [BingyanStudio/LapisCV](https://github.com/BingyanStudio/LapisCV) | 开发库/框架 | CSS | 5176 | 是 | 基于 Obsidian / Typora 编辑器的 Markdown 简历模板，可以导出 PDF 文件。 | 293 |
| react-visual-editor | [brick-design/brick-design](https://github.com/brick-design/brick-design) | 开发库/框架 | TypeScript | 5141 | 是 | React 的组件可视化拖拽页面编辑与代码生成工具，让不会 React 技术栈的人员可以通过拖拽生成页面。（已迁移至 brick-design/brick-design） | 100 |
| Simple.css | [kevquirk/simple.css](https://github.com/kevquirk/simple.css) | 开发库/框架 | HTML | 5029 | 是 | 一个极简化的 CSS 框架，追求“无类化使用”，即不用指定 class，直接对 HTML 标签生效。 类似的框架还有很多，比如 Pico.css、new.css、MVP.cs... | 201 |
| Goravel | [goravel/goravel](https://github.com/goravel/goravel) | 开发库/框架 | Go | 4997 | 待确认 | Go 语言的 Web 开发框架，与 PHP 的 Laravel 框架保持一致，方便快速上手。 | 349 |
| Fakeflix | [Th3Wall/Fakeflix](https://github.com/Th3Wall/Fakeflix) | 开发库/框架 | JavaScript | 4944 | 是 | 网友写的 Netflix 的前端仿制品，用来练习 React + Redux 的用法。 | 170 |
| vdoing | [xugaoyi/vuepress-theme-vdoing](https://github.com/xugaoyi/vuepress-theme-vdoing) | 开发库/框架 | Vue | 4882 | 是 | VuePress 的一款主题，可以用于个人博客或知识管理。 | 108 |
| musikcube | [clangen/musikcube](https://github.com/clangen/musikcube) | 开发库/框架 | C++ | 4875 | 否 | 一个基于终端的跨平台音乐播放器，同时也是一个流媒体音频服务器，可以在手机上连接它收听音乐。 | 215 |
| react-mosaic | [nomcopter/react-mosaic](https://github.com/nomcopter/react-mosaic) | 开发库/框架 | TypeScript | 4805 | 是 | 一个基于 React 的浏览器窗格框架，可以让网页显示多窗格的效果。 | 88 |
| pinyin-pro | [zh-lx/pinyin-pro](https://github.com/zh-lx/pinyin-pro) | 开发库/框架 | TypeScript | 4789 | 是 | 汉字与拼音转换的 JavaScript 库。 | 190 |
| Flint | [microsoft/flint-chart](https://github.com/microsoft/flint-chart) | 开发库/框架 | TypeScript | 4666 | 是 | 微软研究院与中国人民大学合作的一个可视化图表引擎，将原始数据处理成统一格式，再经由指定的图表库渲染成可视化图表。它主要给 AI 调用。 目前，支持的图表库有 Vega-Lit... | 403 |
| walt | [ballercat/walt](https://github.com/ballercat/walt) | 开发库/框架 | JavaScript | 4626 | 否 | 前端程序员使用 WebAssembly 的最大障碍，就是它要求你深入掌握一门后端语言。于是，就有人尝试把 JS 代码编译成 WebAssembly。Walt 就是这样的一个项... | 28 |
| StreamSaver.js | [jimmywarting/StreamSaver.js](https://github.com/jimmywarting/StreamSaver.js) | 开发库/框架 | JavaScript | 4380 | 是 | 流媒体保存成本地文件的浏览器库。 | 51 |
| absurd-sql | [jlongster/absurd-sql](https://github.com/jlongster/absurd-sql) | 开发库/框架 | JavaScript | 4315 | 否 | 一个很酷的 JS 库，将浏览器的 indexedDB 作为网页数据储存的后端，在它之上加了一层 SQLite。也就是说，用户会跟一个全功能的 SQLite 实现互动，但是数据... | 180 |
| react-chrono | [prabhuignoto/react-chrono](https://github.com/prabhuignoto/react-chrono) | 开发库/框架 | TypeScript | 4200 | 是 | React 的时间轴组件。 | 131 |
| PaperCSS | [papercss/papercss](https://github.com/papercss/papercss) | 开发库/框架 | SCSS | 4196 | 是 | 具有手绘效果的 CSS 组件库。 | 63 |
| 猫步简历 | [Hacker233/resume-design](https://github.com/Hacker233/resume-design) | 开发库/框架 | Vue | 4165 | 是 | 免费开源的简历制作工具，提供各种模版和主题，可以定制化模块。 | 334 |
| nullboard | [apankrat/nullboard](https://github.com/apankrat/nullboard) | 开发库/框架 | HTML | 4142 | 是 | 一个最小化的浏览器看板工具，可以用来任务管理，数据都保存在本地。 | 64、147 |
| v8n | [imbrn/v8n](https://github.com/imbrn/v8n) | 开发库/框架 | JavaScript | 4137 | 是 | 一个浏览器的表单验证库，采用链式写法，特点是易读易写。 | 15 |
| AI 视频图文创作助手 | [hanshuaikang/AI-Media2Doc](https://github.com/hanshuaikang/AI-Media2Doc) | 开发库/框架 | Vue | 4130 | 是 | 将任意视频/音频，转化为各种风格的文章，可在本地部署。 | 345 |
| mometa | [imcuttle/mometa](https://github.com/imcuttle/mometa) | 开发库/框架 | TypeScript | 4083 | 是 | 一个开源的可视化低代码编程平台，可以引入外部组件库建立物料库。 | 192 |
| vue-draggable-plus | [Alfred-Skyblue/vue-draggable-plus](https://github.com/Alfred-Skyblue/vue-draggable-plus) | 开发库/框架 | Vue | 4008 | 是 | Vue2 & Vue3 的拖拽组件。 | 281 |
| instagram.css | [picturepan2/instagram.css](https://github.com/picturepan2/instagram.css) | 开发库/框架 | CSS | 4005 | 是 | 一个 CSS 开源库，提供纯 CSS 的 Instagram 滤镜实现。 | 52 |
| Mpx | [didi/mpx](https://github.com/didi/mpx) | 开发库/框架 | JavaScript | 3954 | 是 | 滴滴团队开发的一款致力于提高开发体验的小程序框架，把 Web 开发体验（Vue + Webpack）带入小程序。 | 65 |
| Microdiff | [AsyncBanana/microdiff](https://github.com/AsyncBanana/microdiff) | 开发库/框架 | JavaScript | 3878 | 是 | 一个 JS 库，用来对两个对象进行 Diff 比较，判断它们有何不同，体积非常小，不到 1KB。 | 186 |
| SkyWater SKY130 PDK | [google/skywater-pdk](https://github.com/google/skywater-pdk) | 开发库/框架 | Python | 3861 | 待确认 | 谷歌发起的一个项目，任何人都可以提交芯片设计，由代工厂以130纳米制程做出来。它的主要目的是建立开源的芯片设计生态，取代目前的封闭生态，参见介绍文章。 | 232 |
| Grade.js | [benhowdle89/grade](https://github.com/benhowdle89/grade) | 开发库/框架 | JavaScript | 3745 | 是 | 这个 JS 库可以从图像提取两种主要颜色，然后生成渐变色背景。 | 61 |
| RxEditor | [codebdy/rxdrag](https://github.com/codebdy/rxdrag) | 开发库/框架 | TypeScript | 3740 | 是 | 一款开源的可视化低代码前端工具，可以拖拽生成和编辑组件，目前仅支持 React，查看 Demo。（已迁移至 codebdy/rxdrag） | 246 |
| React Arborist | [jameskerr/react-arborist](https://github.com/jameskerr/react-arborist) | 开发库/框架 | TypeScript | 3726 | 是 | 一个 React 树状视图组件，支持项目的拖拉和点击编辑。（已迁移至 jameskerr/react-arborist） | 212 |
| camelot | [atlanhq/camelot](https://github.com/atlanhq/camelot) | 开发库/框架 | Python | 3702 | 待确认 | 从 PDF 文件（非扫描）里面提取表格的 Python 库。（已归档；已迁移至 atlanhq/camelot） | 26 |
| 3DDFA | [cleardusk/3DDFA](https://github.com/cleardusk/3DDFA) | 开发库/框架 | Python | 3676 | 待确认 | 端到端的三维人脸重建，基于 MobileNet 网络框架，在 CPU 上能达到实时。 | 44 |
| remi | [rawpython/remi](https://github.com/rawpython/remi) | 开发库/框架 | Python | 3629 | 待确认 | Python 的图形界面库，最大特点就是采用了 HTML 界面。脚本加入这个库以后，可以生成网页接口，使用浏览器访问。（已迁移至 rawpython/remi） | 27 |
| Rsbuild | [web-infra-dev/rsbuild](https://github.com/web-infra-dev/rsbuild) | 开发库/框架 | TypeScript | 3438 | 是 | 一个 Web 构建工具，可以取代 Webpack，减少 90% 的配置并获得 10 倍的构建速度。 | 280 |
| Fantastic-admin | [fantastic-admin/basic](https://github.com/fantastic-admin/basic) | 开发库/框架 | Vue | 3437 | 是 | 一款开箱即用的 Vue3 中后台管理系统框架。 | 276 |
| Pines | [thedevdojo/pines](https://github.com/thedevdojo/pines) | 开发库/框架 | HTML | 3437 | 是 | 一个基于 Tailwind 的 UI 组件库。 | 416 |
| flowchart-fun | [tone-row/flowchart-fun](https://github.com/tone-row/flowchart-fun) | 开发库/框架 | TypeScript | 3411 | 是 | 可能是最简单的流程图制作工具。左边的文本框输入，一行就代表一个新节点，缩进代表隶属关系，右边自动生成图形。 | 151 |
| worklenz | [Worklenz/worklenz](https://github.com/Worklenz/worklenz) | 开发库/框架 | TypeScript | 3334 | 否 | 一个开源的团队项目管理工具，自带后端和前端。 | 353 |
| use-sound | [joshwcomeau/use-sound](https://github.com/joshwcomeau/use-sound) | 开发库/框架 | JavaScript | 3159 | 是 | 一个 React 钩子函数，用来添加声音效果，比如点击按钮发出“滴”的一声。 | 161 |
| Triplit | [aspen-cloud/triplit](https://github.com/aspen-cloud/triplit) | 开发库/框架 | TypeScript | 3126 | 否 | 一个全栈数据库，可以同时运行在服务器和浏览器，并且前后端还能自动同步数据。 | 313 |
| ghostty-web | [coder/ghostty-web](https://github.com/coder/ghostty-web) | 开发库/框架 | TypeScript | 3120 | 是 | 这个项目将终端模拟器 Ghostty 编译成 WASM 代码，从而可以在网页里面使用一个全功能的终端。 | 413 |
| vue-renderer-markdown | [Simon-He95/markstream-vue](https://github.com/Simon-He95/markstream-vue) | 开发库/框架 | Vue | 3071 | 是 | Vue 框架的 markdown 渲染组件，针对 AI 的 markdown 流式传输场景。（已迁移至 Simon-He95/markstream-vue） | 365 |
| markstream-vue | [Simon-He95/markstream-vue](https://github.com/Simon-He95/markstream-vue) | 开发库/框架 | Vue | 3071 | 是 | 针对 AI 吐出的流式 markdown 的渲染库，提供 Vue 实现。 | 397 |
| code-inspector | [zh-lx/code-inspector](https://github.com/zh-lx/code-inspector) | 开发库/框架 | TypeScript | 3056 | 是 | 一个 Vue 的开发者工具，点击页面上的某个元素，它自动打开代码编辑器，定位到对应的代码位置。 | 259、289 |
| Vue DevTools Next | [vuejs/devtools](https://github.com/vuejs/devtools) | 开发库/框架 | TypeScript | 2956 | 是 | Vue 官方开发者工具的下一个迭代，旨在增强 Vue 开发者体验。（已迁移至 vuejs/devtools） | 286 |
| Web-Tracing | [M-cheng-web/web-tracing](https://github.com/M-cheng-web/web-tracing) | 开发库/框架 | TypeScript | 2953 | 是 | 一个开源的前端埋点工具，提供项目监控。 | 300 |
| Great Tables | [posit-dev/great-tables](https://github.com/posit-dev/great-tables) | 开发库/框架 | Python | 2945 | 待确认 | 一个可以生成复杂表格的 Python 库。 | 413 |
| handtrack.js | [victordibia/handtrack.js](https://github.com/victordibia/handtrack.js) | 开发库/框架 | JavaScript | 2933 | 是 | 一个在浏览器中进行实时手部检测的 JS 库。 | 53 |
| elsa | [elsaland/elsa](https://github.com/elsaland/elsa) | 开发库/框架 | TypeScript | 2833 | 是 | 一个用 Go 语言写的轻量级的 JavaScript 和 TypeScript 运行时。 | 128 |
| dumper.js | [ziishaned/dumper.js](https://github.com/ziishaned/dumper.js) | 开发库/框架 | JavaScript | 2745 | 是 | 一个用于调试时方便打印变量值的 JS 库。（已迁移至 ziishaned/dumper.js） | 20 |
| macOS Monterey Web | [PuruVJ/macos-web](https://github.com/PuruVJ/macos-web) | 开发库/框架 | Svelte | 2698 | 是 | 使用 Svelte 框架在网页上模拟 macOS Monterey 的 UI。 | 174 |
| schedule-x | [schedule-x/schedule-x](https://github.com/schedule-x/schedule-x) | 开发库/框架 | TypeScript | 2627 | 是 | 谷歌日历的开源模仿品。 | 285 |
| 7.css | [khang-nd/7.css](https://github.com/khang-nd/7.css) | 开发库/框架 | SCSS | 2512 | 是 | 一个 CSS 框架，用来复现 Windows 7 的 UI。 | 180 |
| griffith | [zhihu/griffith](https://github.com/zhihu/griffith) | 开发库/框架 | TypeScript | 2505 | 是 | React 的视频播放器组件。 | 55 |
| OxideTerm | [AnalyseDeCircuit/oxideterm](https://github.com/AnalyseDeCircuit/oxideterm) | 开发库/框架 | Rust | 2497 | 否 | 基于 Rust 语言的跨平台 SSH 终端，功能较多，使用 Tauri 桌面框架。 | 391 |
| TvT.js | [hawk86104/three-vue-tres](https://github.com/hawk86104/three-vue-tres) | 开发库/框架 | JavaScript | 2495 | 是 | 一个基于 ThreeJS + Vue + TresJS 封装的框架，用 Vue 组件的方式写 3D 可视化项目。（已迁移至 hawk86104/three-vue-tres） | 320 |
| texme | [susam/texme](https://github.com/susam/texme) | 开发库/框架 | JavaScript | 2435 | 是 | 一个自动渲染 Markdown + Latex 文档的 JS 库。 | 31、88、137 |
| devices.css | [picturepan2/devices.css](https://github.com/picturepan2/devices.css) | 开发库/框架 | SCSS | 2432 | 是 | 一些主要的电子消费产品外观图片的 CSS 实现。 | 52 |
| Criterion | [Snaipe/Criterion](https://github.com/Snaipe/Criterion) | 开发库/框架 | C | 2325 | 待确认 | C/C++ 的单元测试框架。 | 228 |
| Sendune | [SendWithSES/Drag-and-Drop-Email-Designer](https://github.com/SendWithSES/Drag-and-Drop-Email-Designer) | 开发库/框架 | TypeScript | 2313 | 是 | 一个可视化的 HTML 电子邮件设计工具，代码开源。类似的还有一个 HTML 邮件制作库 mjml。 | 310 |
| ward | [Rudolf-Barbu/Ward](https://github.com/Rudolf-Barbu/Ward) | 开发库/框架 | CSS | 2305 | 否 | 一个简单的服务器监控的仪表盘，基于 Java。（已迁移至 Rudolf-Barbu/Ward） | 115 |
| Piano Trainer | [ZaneH/piano-trainer](https://github.com/ZaneH/piano-trainer) | 开发库/框架 | TypeScript | 2231 | 是 | 一个跨平台的钢琴训练软件，通过一个个小练习，帮助初学者学会弹钢琴。目前好像不支持电脑键盘，必须使用 MIDI 键盘。 | 221 |
| freeciv-web | [freeciv/freeciv-web](https://github.com/freeciv/freeciv-web) | 开发库/框架 | JavaScript | 2230 | 是 | 仿照《文明》的开源 Web 实时战略游戏，可以单人或多人在浏览器里面玩。 | 53 |
| APIAuto | [TommyLemon/APIAuto](https://github.com/TommyLemon/APIAuto) | 开发库/框架 | JavaScript | 2223 | 是 | 腾讯公司内部的开源项目，一个强大的 HTTP 接口测试工具，可以机器学习零代码对接口测试。 | 181 |
| stickybits | [dollarshaveclub/stickybits](https://github.com/dollarshaveclub/stickybits) | 开发库/框架 | JavaScript | 2155 | 是 | CSS 的 `position: sticky` 是一个很有用的设置，但是老的浏览器不支持。这个 JS 库是该功能的垫片库。（已归档） | 33 |
| SRPC | [sogou/srpc](https://github.com/sogou/srpc) | 开发库/框架 | C++ | 2145 | 待确认 | 搜狗公司开源的一个 RPC 远程调用框架，使用 C++ 编写，支持多种传输协议和数据格式。 | 171 |
| js-cloudimage-360-view | [scaleflex/cloudimage-360-view](https://github.com/scaleflex/cloudimage-360-view) | 开发库/框架 | JavaScript | 2132 | 是 | 一个可以360度旋转观看图片的 JS 库，用于在网页上展示商品。（已迁移至 scaleflex/cloudimage-360-view） | 57 |
| dropcss | [leeoniya/dropcss](https://github.com/leeoniya/dropcss) | 开发库/框架 | HTML | 2124 | 是 | 一个清理样式表里面无用的 CSS 代码的工具。 | 54 |
| saber | [saberland/saber](https://github.com/saberland/saber) | 开发库/框架 | JavaScript | 2114 | 是 | 一个 Node.js 的静态网站生成器，类似 Hugo，但是支持 Vue、React 或其他前端框架编写 UI。（已归档） | 62 |
| LinkDOM | [WebReflection/linkedom](https://github.com/WebReflection/linkedom) | 开发库/框架 | HTML | 2110 | 是 | JSDOM 的一个替代品，使用 JavaScript 解析 HTML 字符串，返回一个 DOM 对象，在上面实现了 DOM 接口。它比 JSDOM 体积更小、速度更快、内存占... | 150 |
| BroadcastChannel | [miantiao-me/BroadcastChannel](https://github.com/miantiao-me/BroadcastChannel) | 开发库/框架 | CSS | 2097 | 是 | 将你的 Telegram Channel 转为微博客。（已迁移至 miantiao-me/BroadcastChannel） | 321 |
| Stock SDK | [chengzuopeng/stock-sdk](https://github.com/chengzuopeng/stock-sdk) | 开发库/框架 | TypeScript | 2067 | 是 | 获取股票行情的开源 JavaScript SDK，纯前端抓取，无需后端服务，实时行情来自腾讯财经/东方财富等公开接口。 | 397 |
| Vizzu | [vizzuhq/vizzu-lib](https://github.com/vizzuhq/vizzu-lib) | 开发库/框架 | JavaScript | 2057 | 是 | 一个 JS 的数据可视化动画库，功能很强，可以用来制作数据图表的动画。 | 189 |
| SunEditor | [JiHong88/suneditor](https://github.com/JiHong88/suneditor) | 开发库/框架 | JavaScript | 2055 | 是 | 一个开源的“所见即所得”编辑器，兼容性比较好。 | 301 |
| AIComicBuilder | [LingyiChen-AI/AIComicBuilder](https://github.com/LingyiChen-AI/AIComicBuilder) | 开发库/框架 | TypeScript | 2038 | 是 | 开源的 AI 动漫视频生成系统，只需输入文字剧本，即可自动完成角色提取、分镜设计、关键帧生成、视频合成的全流程。（已迁移至 LingyiChen-AI/AIComicBuilder） | 389 |
| jsvu | [GoogleChromeLabs/jsvu](https://github.com/GoogleChromeLabs/jsvu) | 开发库/框架 | JavaScript | 2036 | 是 | jsvu 是一个 JS 引擎的调用器，用来调用各种 JS 引擎（比如 V8、QuickJS、Chakra 等等），或者同一个引擎的各种版本。它的主要用途是测试代码在不同引擎下... | 180 |
| WordPress WASM | [WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) | 开发库/框架 | JavaScript | 2004 | 否 | 一个很有趣的项目，把 PHP 编译成 WASM 文件，然后让 WordPress 运行在里面。 也就是说，WordPress 完全运行在前端，没有 PHP 服务器。（已迁移至 WordPress/wordpress-playground） | 234 |
| Hooks Admin | [HalseySpicy/Hooks-Admin](https://github.com/HalseySpicy/Hooks-Admin) | 开发库/框架 | TypeScript | 1949 | 是 | 基于 React18、React-Router v6、React-Hooks、Redux、TypeScript、Vite2、Ant-Design 搭建的一套后台管理界面，这里... | 212 |
| tinypdf | [Lulzx/tinypdf](https://github.com/Lulzx/tinypdf) | 开发库/框架 | TypeScript | 1930 | 是 | 一个极小化的 JS 库，用来生成 PDF 文件，只有 3KB。 | 396 |
| RSS-proxy | [damoeb/rss-proxy](https://github.com/damoeb/rss-proxy) | 开发库/框架 | TypeScript | 1927 | 是 | 这个工具可以为任意 HTML 页面生成 RSS 订阅，只要页面有变动，你就会得到通知。 | 195 |
| dompdf | [lmn1919/dompdf.js](https://github.com/lmn1919/dompdf.js) | 开发库/框架 | TypeScript | 1927 | 是 | 一个网页 JS 库，可以将某个 DOM 节点生成为非图片式的 PDF 文件。 | 384 |
| big_screen | [TurboWay/big_screen](https://github.com/TurboWay/big_screen) | 开发库/框架 | HTML | 1886 | 否 | 数据大屏生成工具，后端使用 flask。只要传一下数据，就可以制作出数据大屏，适合不了解前端的数据工作者。 | 128 |
| img-2 | [RevillWeb/img-2](https://github.com/RevillWeb/img-2) | 开发库/框架 | HTML | 1877 | 是 | 一个 WebComponent 组件，使用 &lt; img-2> 取代 &lt; img>，可以只显示第一屏的图片，其他图片通过 Web Worker 预下载，一旦该图片进... | 3 |
| weapp-tailwindcss | [weapp-tailwindcss/weapp-tailwindcss](https://github.com/weapp-tailwindcss/weapp-tailwindcss) | 开发库/框架 | TypeScript | 1866 | 是 | 小程序使用 tailwindcss 的全面解决方案。（已迁移至 weapp-tailwindcss/weapp-tailwindcss） | 287 |
| Ant Design X Vue | [wzc520pyfm/ant-design-x-vue](https://github.com/wzc520pyfm/ant-design-x-vue) | 开发库/框架 | TypeScript | 1866 | 是 | Ant Design X 的 Vue 移植，专门用来做 AI 的前端界面。 | 339 |
| DashPress | [dashpresshq/dashpress](https://github.com/dashpresshq/dashpress) | 开发库/框架 | TypeScript | 1859 | 否 | 一个开源工具，只需执行一个命令，就会自动分析数据库结构，生成管理后台，号称不用写代码。 | 296 |
| md2pdf | [realdennis/md2pdf](https://github.com/realdennis/md2pdf) | 开发库/框架 | JavaScript | 1855 | 是 | 通过浏览器，将 Markdown 文本保存成 PDF 文件，并且可以定制页面。 | 55 |
| AI as Workspace | [NitroRCr/AIaW](https://github.com/NitroRCr/AIaW) | 开发库/框架 | TypeScript | 1839 | 是 | 开源的全功能 AI 大模型客户端，自带 Web UI。 | 336 |
| TDesign 小程序组件库 | [Tencent/tdesign-miniprogram](https://github.com/Tencent/tdesign-miniprogram) | 开发库/框架 | Vue | 1823 | 是 | 腾讯的设计系统 TDesign 适配微信小程序的组件库。 | 240 |
| CozyClay | [HaD0Yun/CozyClay](https://github.com/HaD0Yun/CozyClay) | 开发库/框架 | JavaScript | 1771 | 是 | 在浏览器中搭建场景框架、摆放角色姿势、编写镜头运动和剪辑，然后交给 AI 视频模型更准确生成视频。（已迁移至 HaD0Yun/CozyClay） | 410 |
| Remote Browser | [intoli/remote-browser](https://github.com/intoli/remote-browser) | 开发库/框架 | JavaScript | 1745 | 是 | 一个浏览器自动化框架，可以用脚本控制已经打开的浏览器。 | 2 |
| sitemap.js | [ekalinin/sitemap.js](https://github.com/ekalinin/sitemap.js) | 开发库/框架 | TypeScript | 1714 | 是 | 生成站点导航文件 sitemap XML 的 JS 库。 | 62 |
| prime | [birkir/prime](https://github.com/birkir/prime) | 开发库/框架 | TypeScript | 1713 | 是 | TypeScript 写的内容管理系统，最大特点是使用 GraphQL API。 | 41 |
| merge-images | [lukechilds/merge-images](https://github.com/lukechilds/merge-images) | 开发库/框架 | JavaScript | 1708 | 是 | 多张图片合成一张图片的浏览器 JS 库，使用了 Canvas。 | 1 |
| Standard Ebooks | [standardebooks/tools](https://github.com/standardebooks/tools) | 开发库/框架 | HTML | 1703 | 是 | Epub 电子书生成工具，参见教程。 | 264 |
| watching-you | [jj811208/watching-you](https://github.com/jj811208/watching-you) | 开发库/框架 | TypeScript | 1702 | 是 | 一个 JS 动画库，可以设定所要观察的 DOM 元素，从而形成一种互动效果，好像页面正在注视用户的操作。 | 230 |
| Soul | [thevahidal/soul](https://github.com/thevahidal/soul) | 开发库/框架 | JavaScript | 1679 | 否 | 一个 JS 库，可以为 SQLite 数据库添加 HTTP 服务，自动提供 RESTful 接口。 | 277 |
| vuepress-theme-reco | [vuepress-reco/vuepress-theme-reco-1.x](https://github.com/vuepress-reco/vuepress-theme-reco-1.x) | 开发库/框架 | Vue | 1596 | 是 | VuePress 的一个主题，为博客定制。（已迁移至 vuepress-reco/vuepress-theme-reco-1.x） | 52 |
| Vue DevTools | [webfansplz/vite-plugin-vue-devtools](https://github.com/webfansplz/vite-plugin-vue-devtools) | 开发库/框架 | TypeScript | 1588 | 是 | 网友实现的 Vue 开发者工具。（已归档） | 254 |
| YAMLResume | [yamlresume/yamlresume](https://github.com/yamlresume/yamlresume) | 开发库/框架 | TypeScript | 1583 | 是 | 使用 YAML 格式创建简历，并通过 LaTeX 输出 PDF，方便进行版本管理。 | 348 |
| rough-charts | [beizhedenglong/rough-charts](https://github.com/beizhedenglong/rough-charts) | 开发库/框架 | TypeScript | 1547 | 是 | 手绘风格的 React 图表库。 | 83 |
| react-particle-effect-button | [transitive-bullshit/react-particle-effect-button](https://github.com/transitive-bullshit/react-particle-effect-button) | 开发库/框架 | JavaScript | 1502 | 是 | 一个 React 组件，按钮点击后会像粒子状消解。 | 18 |
| Peter Cat | [afx-team/petercat](https://github.com/afx-team/petercat) | 开发库/框架 | TypeScript | 1484 | 是 | 根据代码仓库的地址，一键创建答疑机器人，快速集成到项目中。（已迁移至 afx-team/petercat） | 317 |
| faast.js | [faastjs/faast.js](https://github.com/faastjs/faast.js) | 开发库/框架 | TypeScript | 1484 | 是 | 一个封装 AWS Serverless 操作的 JS 库。 | 61 |
| Sunmao | [smartxworks/sunmao-ui](https://github.com/smartxworks/sunmao-ui) | 开发库/框架 | TypeScript | 1446 | 是 | 开发低代码工具的开源框架，内置图形化编辑器，允许开发者封装任何 React 组件，放到编辑器里面使用，参见介绍文章。 | 216 |
| magicCss | [chokcoco/magicCss](https://github.com/chokcoco/magicCss) | 开发库/框架 | HTML | 1443 | 是 | 一个实现各类图形的 CSS 库。 | 91 |
| faces.js | [zengm-games/facesjs](https://github.com/zengm-games/facesjs) | 开发库/框架 | TypeScript | 1375 | 是 | 一个生成随机卡通头像的 JS 库。 | 321 |
| GreenWall | [zmrlft/GreenWall](https://github.com/zmrlft/GreenWall) | 开发库/框架 | TypeScript | 1367 | 是 | 这个工具可以在 GitHub 提交日历上绘出指定的图形。 | 372 |
| vmr | [gvcgo/version-manager](https://github.com/gvcgo/version-manager) | 开发库/框架 | Rust | 1341 | 待确认 | 一个跨平台的通用版本管理器，目前支持40多种编程语言和工具。 另有一个类似工具 vfox。 | 299 |
| main-thread-scheduling | [astoilkov/main-thread-scheduling](https://github.com/astoilkov/main-thread-scheduling) | 开发库/框架 | TypeScript | 1327 | 是 | 这个 JS 模块号称可以把计算量大的任务放到主进程，同时又不会阻塞主进程，UI 界面保持对用户的随时响应。它的源码有学习价值。 | 298 |
| jetpack | [KidkArolis/jetpack](https://github.com/KidkArolis/jetpack) | 开发库/框架 | JavaScript | 1307 | 是 | Webpack 的一个封装，目的是简化 Webpack 的配置，让大多数情况下可以不写配置文件，直接使用 Webpack。 | 42 |
| VineJS | [vinejs/vine](https://github.com/vinejs/vine) | 开发库/框架 | TypeScript | 1281 | 否 | 一个 Node.js 的表单验证库，只用于后端，支持大量验证规则，验证速度快。 | 281 |
| jsonriver | [rictic/jsonriver](https://github.com/rictic/jsonriver) | 开发库/框架 | TypeScript | 1202 | 是 | 一个 JS 库，用于解析 JSON 字符流，可以作用 JSON.parse() 的替代品，后者不支持流模式。 | 386 |
| PlutoPrint | [plutoprint/plutoprint](https://github.com/plutoprint/plutoprint) | 开发库/框架 | Python | 1167 | 待确认 | 一个 Python 库，将 HTML 网页/代码转为高质量的 PDF 文件。 | 363 |
| streamlit-shadcn-ui | [ObservedObserver/streamlit-shadcn-ui](https://github.com/ObservedObserver/streamlit-shadcn-ui) | 开发库/框架 | TypeScript | 1164 | 是 | Python 的 Web 框架 streamlit 的一个组件库。 | 280 |
| 云搭 | [wangyuan389/yunda](https://github.com/wangyuan389/yunda) | 开发库/框架 | Vue | 1163 | 是 | 开源的低代码平台，用来搭建小程序、H5、问卷、图文文章等多种应用，试用 Demo。 | 324 |
| Rsdoctor | [web-infra-dev/rsdoctor](https://github.com/web-infra-dev/rsdoctor) | 开发库/框架 | TypeScript | 1158 | 是 | 一个 JS 构建器的分析工具，能够查看构建产物的模块关系，并分析构建器对代码的更改，支持 Rspack 和 Webpack。 | 292 |
| Superdiff | [DoneDeal0/superdiff](https://github.com/DoneDeal0/superdiff) | 开发库/框架 | TypeScript | 1140 | 是 | 一个 JS 库，对两个对象或数组进行 diff 操作，返回差异的部分。 | 335 |
| fuzzy-search | [m31coding/fuzzy-search](https://github.com/m31coding/fuzzy-search) | 开发库/框架 | TypeScript | 1120 | 是 | 一个前端的模糊搜索库，支持东亚语言。 | 329 |
| Froebel | [MathisBullinger/froebel](https://github.com/MathisBullinger/froebel) | 开发库/框架 | TypeScript | 1111 | 是 | 一个 TypeScript 写的工具函数库（help library），类似于 Lodash，特点是严格强调类型正确，在 Deno 和 npm 都可以使用。 | 227 |
| Timeline Studio | [MartinDelophy/ai-video-editor](https://github.com/MartinDelophy/ai-video-editor) | 开发库/框架 | JavaScript | 1089 | 否 | 在浏览器本地运行的视频 AI 编辑器，素材不上传到后端，具有多轨时间线、自动字幕、多语言配音、人声与伴奏分离、背景移除、智能裁剪和数字人等功能。 | 405 |
| Idify | [zhbhun/idify](https://github.com/zhbhun/idify) | 开发库/框架 | TypeScript | 1054 | 是 | 一个开源软件，将用户上传的人像照，转成证件照，全部使用前端代码，数据不会上传。 | 271 |
| WeMD | [tenngoxars/WeMD](https://github.com/tenngoxars/WeMD) | 开发库/框架 | TypeScript | 1047 | 是 | 开源的 Markdown 微信公众号编辑器。 | 378 |
| CodeSwing | [lostintangent/codeswing](https://github.com/lostintangent/codeswing) | 开发库/框架 | TypeScript | 1001 | 是 | VS Code 的一个插件，提供交互式编码环境，可以直接运行 HTML / JavaScript / CSS 代码。（已迁移至 lostintangent/codeswing） | 140 |
| wfrest | [wfrest/wfrest](https://github.com/wfrest/wfrest) | 开发库/框架 | C++ | 1000 | 待确认 | 微型的 C++ 框架，让你快速架设一个高性能服务，提供 Rest API。 | 190 |
| Nostalgist.js | [arianrhodsandlot/nostalgist](https://github.com/arianrhodsandlot/nostalgist) | 开发库/框架 | TypeScript | 993 | 是 | 一个在浏览器中运行怀旧游戏主机模拟器的 JavaScript 库，比如运行任天堂FC 模拟器、世嘉 MD 模拟器、街机模拟器等等。 | 285 |
| QuickJS | [sebastianwessel/quickjs](https://github.com/sebastianwessel/quickjs) | 开发库/框架 | TypeScript | 962 | 是 | 一个 npm 模块，使用 WebAssembly 建立了一个沙箱，让 JS 代码在沙箱中运行。 | 308 |
| imgsquash | [eashish93/imgsquash](https://github.com/eashish93/imgsquash) | 开发库/框架 | JavaScript | 947 | 是 | 基于 Node.js 的图像压缩服务，有 Web 界面，非常方便部署成微服务。（已归档） | 63 |
| Magic English Buddy | [xckevin/magic-english-buddy](https://github.com/xckevin/magic-english-buddy) | 开发库/框架 | TypeScript | 934 | 是 | 面向小朋友的英语阅读学习工具，通过 AI 生成个性化英语故事，提供文本朗读和单词高亮。 | 377 |
| office-open-xml-viewer | [yukiyokotani/office-open-xml-viewer](https://github.com/yukiyokotani/office-open-xml-viewer) | 开发库/框架 | TypeScript | 928 | 是 | 一个前端 JS 组件，用于渲染 Office 文件。 | 400 |
| vectorious | [mateogianolio/vectorious](https://github.com/mateogianolio/vectorious) | 开发库/框架 | TypeScript | 918 | 是 | 一个用于矩阵计算的 JS 库。 | 279 |
| EPUB Translator | [oomol-lab/epub-translator](https://github.com/oomol-lab/epub-translator) | 开发库/框架 | Python | 898 | 待确认 | 一个使用 AI 模型，对 epub 电子书进行双语翻译的 Python 库。 | 357 |
| base2048 | [qntm/base2048](https://github.com/qntm/base2048) | 开发库/框架 | JavaScript | 885 | 是 | 一个 JS 库，将 Base64 扩展到了2048个字符，从而使得二进制数据，可以转成非常短的字符串。 | 228 |
| Light Chaser | [DaguPyz/DataVisool](https://github.com/DaguPyz/DataVisool) | 开发库/框架 | TypeScript | 876 | 是 | 数据可视化大屏设计器，基于 React + Mobx。（已迁移至 DaguPyz/DataVisool） | 260 |
| Liubai | [yenche123/liubai](https://github.com/yenche123/liubai) | 开发库/框架 | TypeScript | 865 | 是 | 开源的微信机器人，在微信里面同时调用三个 AI 模型，完成各种任务。 | 331 |
| ThriveX | [LiuYuYang01/ThriveX-Blog](https://github.com/LiuYuYang01/ThriveX-Blog) | 开发库/框架 | TypeScript | 862 | 否 | 一个开源的博客系统，基于 Next14 + Spring Boot。链接是前端仓库，另有后端和控制台。 | 325 |
| jsontr.ee | [The-01-Company/jsontr.ee](https://github.com/The-01-Company/jsontr.ee) | 开发库/框架 | JavaScript | 862 | 是 | 一个 JS 网页库，将 JSON 数据转成可视化的树状图。（已迁移至 The-01-Company/jsontr.ee） | 328 |
| css-sweeper | [propjockey/css-sweeper](https://github.com/propjockey/css-sweeper) | 开发库/框架 | HTML | 856 | 是 | 一个只用 HTML 和 CSS 实现的扫雷游戏，不使用 JavaScript。 | 118 |
| Shion | [shion-app/shion](https://github.com/shion-app/shion) | 开发库/框架 | Vue | 848 | 是 | 开源的 Windows 软件，用来追踪统计个人的时间消耗，自动记录各种软件的使用时间，以及同步浏览器历史。（已归档） | 298 |
| svg-inject | [iconfu/svg-inject](https://github.com/iconfu/svg-inject) | 开发库/框架 | TypeScript | 837 | 是 | 这个 JS 库可以将网页上的外联 SVG 图像，变为内嵌的 SVG 图像，从而使得全局的 CSS 样式文件可以对这个图像生效。 | 30 |
| Aimless.js | [ChrisCavs/aimless.js](https://github.com/ChrisCavs/aimless.js) | 开发库/框架 | TypeScript | 816 | 是 | 一个生成各种随机值的 JS 库。 | 264 |
| GridManager | [baukh789/GridManager](https://github.com/baukh789/GridManager) | 开发库/框架 | JavaScript | 809 | 是 | 一个网页表格的 JS 库，支持多种操作。 | 55 |
| Mdpdf | [elliotblackburn/mdpdf](https://github.com/elliotblackburn/mdpdf) | 开发库/框架 | TypeScript | 802 | 是 | 一个将 Markdown 转为 PDF 文件的 JS 库，底层是谷歌的无头浏览器 Puppeteer。（已迁移至 elliotblackburn/mdpdf） | 140 |
| letterpad | [letterpad/letterpad](https://github.com/letterpad/letterpad) | 开发库/框架 | TypeScript | 791 | 是 | Node 语言编写的博客建站工具。 | 12 |
| STDF | [any-tdf/any-tdf](https://github.com/any-tdf/any-tdf) | 开发库/框架 | TypeScript | 776 | 是 | 基于 Svelte 与 Tailwind 的移动页面组件库。（已迁移至 any-tdf/any-tdf） | 259 |
| Clock Dashboard | [teojs/clock-dashboard](https://github.com/teojs/clock-dashboard) | 开发库/框架 | Vue | 754 | 是 | 天气时钟看板，适合老旧的电子设备再利用。 | 379 |
| Retypeset | [radishzzz/astro-theme-retypeset](https://github.com/radishzzz/astro-theme-retypeset) | 开发库/框架 | TypeScript | 718 | 是 | 读者投稿的一款简约的 Astro 博客主题。 | 344 |
| ant-codeAI | [sparrow-js/an-codeAI](https://github.com/sparrow-js/an-codeAI) | 开发库/框架 | TypeScript | 716 | 是 | 通过 OpenAI、Gemini 等模型，生成 Web（React，Vue，Tailwind CSS）和 native（react native）代码。（已迁移至 sparrow-js/an-codeAI） | 286 |
| html2json | [Jxck/html2json](https://github.com/Jxck/html2json) | 开发库/框架 | JavaScript | 710 | 是 | 一个 JS 库，可以将 HTML 代码与 JSON 代码互相转换。（已归档） | 180 |
| presenta | [presenta-software/presenta-lib](https://github.com/presenta-software/presenta-lib) | 开发库/框架 | JavaScript | 699 | 是 | 一个 JS 的网页幻灯片库，特色是可定制的选项多。 | 133 |
| Web Visual Editor | [urin/vscode-web-visual-editor](https://github.com/urin/vscode-web-visual-editor) | 开发库/框架 | JavaScript | 692 | 是 | 开源的 VS Code 插件，实时编辑预览 HTML 文件。 | 397 |
| Youtube AI 插件 | [PaoloJN/recap](https://github.com/PaoloJN/recap) | 开发库/框架 | TypeScript | 674 | 是 | 一个浏览器的开源插件，在 Youtube 的视频播放页面上插入一个 AI 聊天区域，会给出当前视频的总结，你也可以对当前视频提问。（已迁移至 PaoloJN/recap） | 303 |
| Quickdraw | [quickdrawjs/quickdraw](https://github.com/quickdrawjs/quickdraw) | 开发库/框架 | JavaScript | 668 | 是 | 无限画布白板 SDK，可以集成到 React、React Native 或纯 JS 应用中。 | 407 |
| luci-theme-aurora | [eamonxg/luci-theme-aurora](https://github.com/eamonxg/luci-theme-aurora) | 开发库/框架 | JavaScript | 663 | 是 | 一款 OpenWrt LuCI 现代感主题，基于 Vite 和 Tailwind CSS。 | 385 |
| throttled-py | [ZhuoZhuoCrayon/throttled-py](https://github.com/ZhuoZhuoCrayon/throttled-py) | 开发库/框架 | Python | 655 | 待确认 | 一个 Python 库，用来对函数进行限流，提供各种限流算法。 | 344 |
| Feedsmith | [macieklamberski/feedsmith](https://github.com/macieklamberski/feedsmith) | 开发库/框架 | TypeScript | 644 | 是 | 一个用于 RSS 解析和生成的 JS 库。 | 377 |
| osgood | [IntrinsicLabs/osgood](https://github.com/IntrinsicLabs/osgood) | 开发库/框架 | Rust | 639 | 否 | 一个专门运行 JavaScript 脚本的 HTTP 服务器。你可以把它想象成内置了 Express 框架的 JS 运行时。 | 69 |
| OpenAPI-UI | [rookie-luochao/openapi-ui](https://github.com/rookie-luochao/openapi-ui) | 开发库/框架 | TypeScript | 636 | 是 | 该工具生成 Swagger 或 OpenAPI 3 格式的 API 接口文档，也可当作简洁的 Postman 使用。 | 293 |
| HTTP Server Online | [EtherDream/http-server-online](https://github.com/EtherDream/http-server-online) | 开发库/框架 | JavaScript | 635 | 是 | 一个纯前端的静态资源服务器，可以在前端展示本地目录的内容。 | 185 |
| spiderman | [TurboWay/spiderman](https://github.com/TurboWay/spiderman) | 开发库/框架 | Python | 611 | 待确认 | 一个通用的分布式爬虫框架，基于 scrapy-redis，只需编写少量代码即可完成分布式爬虫抓取数据。 | 108 |
| darken | [ColinEspinas/darken](https://github.com/ColinEspinas/darken) | 开发库/框架 | JavaScript | 603 | 是 | 一个 JS 脚本，一行代码让网页从亮模式变为暗模式。 | 98 |
| naive-ui-pro | [Zheng-Changfu/naive-ui-pro](https://github.com/Zheng-Changfu/naive-ui-pro) | 开发库/框架 | TypeScript | 598 | 是 | 中后台管理面板的前端解决方案，基于 vue3 + vite。 | 363 |
| Upyo | [dahlia/upyo](https://github.com/dahlia/upyo) | 开发库/框架 | TypeScript | 586 | 是 | 一个 JS 库，提供 email 收发的所有功能。 | 357 |
| Muboard | [susam/muboard](https://github.com/susam/muboard) | 开发库/框架 | JavaScript | 561 | 是 | 一个 JS 库，在网页上展示一个可以书写数学公式的黑板。 | 171 |
| OnlyOffice Web Comp | [electroluxcode/onlyoffice-web-comp](https://github.com/electroluxcode/onlyoffice-web-comp) | 开发库/框架 | TypeScript | 549 | 是 | 基于 OnlyOffice 静态 SDK 的浏览器端文档处理方案，网页端完成 Word、Excel、PowerPoint 的查看、编辑与转换，无需后端。 | 403 |
| Ansible Web 管理面板 | [sky22333/ansible-ui](https://github.com/sky22333/ansible-ui) | 开发库/框架 | TypeScript | 546 | 是 | 提供 Ansible 的 Web 界面（批量主机管理、运行剧本任务、命令执行、文件传输和 Web 终端等）。 | 359 |
| guns-lite | [enilu/guns-lite](https://github.com/enilu/guns-lite) | 开发库/框架 | JavaScript | 526 | 是 | 一个基于 spring boot 的后台管理系统，前台是 Vue.js。 | 44 |
| Teamlinker | [Teamlinker/Teamlinker](https://github.com/Teamlinker/Teamlinker) | 开发库/框架 | TypeScript | 520 | 是 | 一个开源的团队协作平台，包含项目、Wiki、日历、会议、聊天和网盘等功能。 | 284 |
| deeplinks.js | [WesleyAC/deeplinks](https://github.com/WesleyAC/deeplinks) | 开发库/框架 | TypeScript | 516 | 是 | 这个 JS 库可以为选中的文本生成锚点，其他人访问带有这个锚点的 URL，就能看到选中的文本。 | 190 |
| EVM | [scriptiot/evm](https://github.com/scriptiot/evm) | 开发库/框架 | C | 498 | 否 | 一个国产的针对物联网的超轻量虚拟机，本质上是一款通用、精简的嵌入式虚拟机，由语法解析前端框架和字节码运行后端构成，可运行在资源受限制的单片机上。 | 100 |
| qier-player | [vortesnail/qier-player](https://github.com/vortesnail/qier-player) | 开发库/框架 | TypeScript | 493 | 是 | 一个 H5 视频播放器的 React 组件。 | 96 |
| TinyLD | [komodojp/tinyld](https://github.com/komodojp/tinyld) | 开发库/框架 | TypeScript | 481 | 是 | 一个 JS 库，用来判断一段文字是什么语言（汉语、英语、日语等等）。 | 281 |
| Text Search Engine | [cjinhuo/text-search-engine](https://github.com/cjinhuo/text-search-engine) | 开发库/框架 | TypeScript | 477 | 是 | 一个 JS 的模糊搜索库，具有中文拼音的模糊搜索等多种功能。 | 314 |
| FlareStarter | [FlareStarter/flarestarter](https://github.com/FlareStarter/flarestarter) | 开发库/框架 | TypeScript | 477 | 是 | 基于 Cloudflare Workers 的开源全栈 SaaS 起步模板，自带认证、支付、后台等基础设施模块,用于快速启动 SaaS / 出海产品。 | 403 |
| generate-avatar | [loweisz/generate-avatar](https://github.com/loweisz/generate-avatar) | 开发库/框架 | TypeScript | 470 | 是 | 根据用户的唯一 ID，自动生成头像图片的 JS 库。 | 113 |
| X-Hiring | [hehehai/x-hiring](https://github.com/hehehai/x-hiring) | 开发库/框架 | TypeScript | 458 | 是 | 每日自动抓取于 V2EX 和电鸭社区的招聘信息，使用 Google AI 提取摘要。 | 294 |
| Calendar Remark | [xyxc0673/calendar-remark](https://github.com/xyxc0673/calendar-remark) | 开发库/框架 | TypeScript | 457 | 是 | 这个工具可以标记日历，并生成分享图，适合说明私有的日程安排（比如公司活动），参见介绍文章和 Demo。 | 287 |
| Friendly Challenge | [FriendlyCaptcha/friendly-challenge](https://github.com/FriendlyCaptcha/friendly-challenge) | 开发库/框架 | TypeScript | 453 | 是 | 一个实验性的 Captcha （人类用户识别）开源实现。 传统的人类用户识别，一般都是图像识别。这个工具另辟蹊径，在用户计算机上执行一个计算难题，考验机器的计算能力，脚本机器... | 133 |
| 守望先锋 UI 组件库 | [haixiangyan/overwatch-ui](https://github.com/haixiangyan/overwatch-ui) | 开发库/框架 | Vue | 451 | 是 | 一个《守望先锋》游戏风格的组件库，基于 Vue.js。（已迁移至 haixiangyan/overwatch-ui） | 68 |
| emgithub | [yusanshi/emgithub](https://github.com/yusanshi/emgithub) | 开发库/框架 | HTML | 448 | 是 | 打开 GitHub 仓库某个文件的页面，将地址栏的 github.com 改成 emgithub.com，就可以获得当前文件的嵌入代码，像嵌入 GitHub Gist 代码一... | 294 |
| @zuisong | [zuisong/gemini-openai-proxy](https://github.com/zuisong/gemini-openai-proxy) | 开发库/框架 | TypeScript | 438 | 是 | 这个工具可以起一个服务，将 OpenAI 的 API 调用转为 Gemini Pro API 的 API 调用，从而可以使用现有的 ChatGPT 客户端，体验 Gemini... | 287 |
| Tunelo | [jiweiyuan/tunelo](https://github.com/jiweiyuan/tunelo) | 开发库/框架 | TypeScript | 436 | 否 | 一行命令将本地服务暴露到公网，只需要单个 4MB 二进制文件，使用 QUIC 协议。 | 390 |
| re-editor | [lusfern/re-editor](https://github.com/lusfern/re-editor) | 开发库/框架 | JavaScript | 420 | 是 | 一个基于 Slate 的开箱即用的 React 富文本编辑器，可以定制化。（已迁移至 lusfern/re-editor） | 57 |
| Tushan | [msgbyte/tushan](https://github.com/msgbyte/tushan) | 开发库/框架 | TypeScript | 420 | 是 | 一个基于 React 的前端框架，用来搭建网站的管理后台。 | 260 |
| scrapydweb | [my8100/files](https://github.com/my8100/files) | 开发库/框架 | 未知 | 420 | 待确认 | Python 爬虫框架 Scrapyd 集群管理的全功能 web UI，支持 Scrapy 日志分析和可视化、自动打包、定时器任务和邮件通知等特色功能。 | 54 |
| React PIN Field | [soywod/react-pin-field](https://github.com/soywod/react-pin-field) | 开发库/框架 | TypeScript | 413 | 是 | 一个 React 组件，生成漂亮的密码（验证码）输入框。 | 153 |
| DropIt | [ThalKod/DropIt](https://github.com/ThalKod/DropIt) | 开发库/框架 | JavaScript | 409 | 是 | 一个浏览器拖放文件上传的 JS 库。 | 34 |
| qier-progress | [vortesnail/qier-progress](https://github.com/vortesnail/qier-progress) | 开发库/框架 | TypeScript | 407 | 是 | 一个网页顶部进度条的 JS 库。 | 97 |
| FicusJS | [ficusjs/ficusjs](https://github.com/ficusjs/ficusjs) | 开发库/框架 | JavaScript | 403 | 是 | 一个轻量级的 Web Components 开发框架，用于快速开发 Web Components 组件。 | 159 |
| proxy-web-storage | [KID-joker/stokado](https://github.com/KID-joker/stokado) | 开发库/框架 | TypeScript | 386 | 是 | 一个 JS 库，用 proxy 封装了 localStorage 和 sessionStorage。除了常规的数据存储，可支持事件监听和设置过期时间。（已迁移至 KID-joker/stokado） | 224 |
| stokado | [KID-joker/stokado](https://github.com/KID-joker/stokado) | 开发库/框架 | TypeScript | 386 | 是 | 浏览器存储对象（比如 localStorage、IndexDB）的包装库，提供统一的 API，以及一些便利的功能（比如过期时间）。 | 297 |
| theme-bmw | [dongyuanxin/theme-bmw](https://github.com/dongyuanxin/theme-bmw) | 开发库/框架 | CSS | 373 | 是 | 一款 Hexo 的主题，提供更好的用户体验和更清爽的UI设计。（已归档） | 39 |
| sky | [lucagez/sky](https://github.com/lucagez/sky) | 开发库/框架 | JavaScript | 373 | 是 | 一个形成动态背景的 React 组件。 | 37 |
| SketchyComponent | [5A59/SketchyComponent](https://github.com/5A59/SketchyComponent) | 开发库/框架 | Kotlin | 369 | 待确认 | 一个手绘风格的安卓组件库。（已迁移至 5A59/SketchyComponent） | 92 |
| Id128 | [aarondcohen/id128](https://github.com/aarondcohen/id128) | 开发库/框架 | JavaScript | 346 | 是 | 一个 JavaScript 库，生成 UUID（通用唯一识别码），支持多种算法。 | 160 |
| vscode-common-intellisense | [Simon-He95/common-intellisense](https://github.com/Simon-He95/common-intellisense) | 开发库/框架 | TypeScript | 344 | 是 | VS Code 插件，为主流的前端框架提供代码提示（intellisense）。（已迁移至 Simon-He95/common-intellisense） | 286 |
| common-intellisense | [Simon-He95/common-intellisense](https://github.com/Simon-He95/common-intellisense) | 开发库/框架 | TypeScript | 344 | 是 | VS Code 插件，为多种常用的前端 UI 库提供注释和类型提示。 | 318 |
| gogo | [zenuo/gogo](https://github.com/zenuo/gogo) | 开发库/框架 | HTML | 339 | 是 | 勾勾是一个基于谷歌的开源搜索工具。 | 56 |
| React18 JSON View | [YYsuni/react18-json-view](https://github.com/YYsuni/react18-json-view) | 开发库/框架 | TypeScript | 338 | 是 | 一个展示 JSON 数据的 React 组件。 | 269 |
| 米饭云盘 | [AndySkaura/mifun-storage](https://github.com/AndySkaura/mifun-storage) | 开发库/框架 | HTML | 327 | 是 | 基于 Telegram Channel 的小文件开源存储系统，适合部署为个人图床 / Markdown 图床。 | 406 |
| 柠檬表单 | [nocokit/noco-form](https://github.com/nocokit/noco-form) | 开发库/框架 | TypeScript | 327 | 是 | 开源的表单问卷系统，类似于金数据和飞书问卷，自带管理后台。（已迁移至 nocokit/noco-form） | 347 |
| 兔年定制头像 | [xiaoli1999/custom-avatar](https://github.com/xiaoli1999/custom-avatar) | 开发库/框架 | Vue | 326 | 是 | 上传照片，合成一张兔年头像，多种样式可选，代码开源。（已迁移至 xiaoli1999/custom-avatar） | 242 |
| MarkCard Studio | [pangxiaobin/MarkCardStudio](https://github.com/pangxiaobin/MarkCardStudio) | 开发库/框架 | Vue | 324 | 是 | 将 Markdown 文本转成分享卡片，提供16套内置主题，可以自动分页、排版，一次导出整套图片或 PDF。 | 408 |
| Accessibility | [ranbuch/accessibility](https://github.com/ranbuch/accessibility) | 开发库/框架 | TypeScript | 320 | 是 | 一个 JS 库，用来增强网页的可用性。只要插入这个库，网页就会出现一个工具栏，让用户自己选择增大字体、加深对比色、增大间隔、朗读文本等等。 | 254 |
| Swap.js | [josephernest/Swap.js](https://github.com/josephernest/Swap.js) | 开发库/框架 | PHP | 312 | 待确认 | 一个很简单的 JS 库，通过 Ajax 让普通的多页面网站，产生单页应用的“局部更新”效果。（已迁移至 josephernest/Swap.js） | 366 |
| React DevTools Plus | [wzc520pyfm/react-devtools-plus](https://github.com/wzc520pyfm/react-devtools-plus) | 开发库/框架 | TypeScript | 308 | 是 | React 调试工具，以 Vite/Webpack 插件形式提供，一键即可在浏览器唤起调试面板。 | 377 |
| obvious.js | [ralliejs/rallie](https://github.com/ralliejs/rallie) | 开发库/框架 | TypeScript | 298 | 是 | 一个国产的微前端框架，解决前端微应用的依赖管理、以及它们之间的通信问题。举例来说，它可以把 React 应用和 Vue 应用组合在一个网页里面。（已迁移至 ralliejs/rallie） | 173 |
| Sitdown | [mdnice/sitdown](https://github.com/mdnice/sitdown) | 开发库/框架 | HTML | 297 | 是 | 一个将 HTML 源码转换为 Markdown 的 JS 库，可以定制规则。 | 97 |
| MojoJson | [scottcgi/MojoJson](https://github.com/scottcgi/MojoJson) | 开发库/框架 | C | 296 | 待确认 | 一个通用的 JSON 解析算法，简单高效快速，提供 C# 和 C 的实现，也可以轻松用其它编程语言实现。 | 96 |
| node-five | [arturadib/node-five](https://github.com/arturadib/node-five) | 开发库/框架 | JavaScript | 295 | 是 | 一个基于 QT 的 Nodejs 框架，用于开发 Node 应用的图形界面。 | 51 |
| MyOCR | [robbyzhaox/myocr](https://github.com/robbyzhaox/myocr) | 开发库/框架 | Python | 290 | 待确认 | 一个基于 Python 的本地 OCR（文字识别）框架。 | 347 |
| construct-ui | [vrimar/construct-ui](https://github.com/vrimar/construct-ui) | 开发库/框架 | TypeScript | 290 | 是 | 一个基于 Mithril.js 框架的前端 UI 组件库。 | 37 |
| DiscovAI | [DiscovAI/DiscovAI-search](https://github.com/DiscovAI/DiscovAI-search) | 开发库/框架 | TypeScript | 289 | 是 | 一个开源的 AI 产品搜索引擎，可以使用自己的数据。 | 311 |
| gandul | [alterebro/accessible-image-lazy-load](https://github.com/alterebro/accessible-image-lazy-load) | 开发库/框架 | JavaScript | 288 | 是 | 一个轻量级的图片惰性加载的 JS 库，使用`<a>`标签替代`<img>`标签。 | 58 |
| svg-text-animate | [oubenruing/svg-text-animate](https://github.com/oubenruing/svg-text-animate) | 开发库/框架 | TypeScript | 281 | 是 | 一个将英语或数字字符，转为 SVG 动画的 JS 库。 | 90 |
| Astro AntfuStyle Theme | [lin-stephanie/astro-antfustyle-theme](https://github.com/lin-stephanie/astro-antfustyle-theme) | 开发库/框架 | Astro | 280 | 待确认 | 一个 Astro 框架的博客网站皮肤，使用该框架时可作为参考。 | 321 |
| bg2x | [isixe/bg2x](https://github.com/isixe/bg2x) | 开发库/框架 | Vue | 279 | 是 | 一款开源的、可选择使用不同 AI 模型的图像超分辨率（放大）工具，最高可将图片放大4倍。所有处理均在浏览器本地完成。 | 415 |
| popular-message | [nihaojob/popular-message](https://github.com/nihaojob/popular-message) | 开发库/框架 | JavaScript | 273 | 是 | 一个轻量级的网页提示消息（prompt）的 JS 库，无任何依赖。 | 167 |
| tRPC | [trpc-group/trpc](https://github.com/trpc-group/trpc) | 开发库/框架 | Lua | 263 | 待确认 | 腾讯内部使用的一款程序远程通信框架，类似于谷歌的 gRPC，首期开源 Go 和 C++ 实现，参见介绍文章。 | 275 |
| MojoJS-Animation | [scottcgi/MojoJS-Animation](https://github.com/scottcgi/MojoJS-Animation) | 开发库/框架 | JavaScript | 260 | 是 | 一个轻量级的 JS 网页动画引擎。 | 96 |
| Casnode | [casnode/casnode](https://github.com/casnode/casnode) | 开发库/框架 | TypeScript | 259 | 否 | 开源的 Discourse 风格的论坛程序，采用 Go + Next.js 开发，数据库默认为 SQLite。 | 418 |
| theme-ad | [dongyuanxin/theme-ad](https://github.com/dongyuanxin/theme-ad) | 开发库/框架 | CSS | 259 | 是 | Hexo 的开源博客主题，针对大屏进行过优化。（已归档） | 47 |
| VAM Seek | [unhaya/vam-seek](https://github.com/unhaya/vam-seek) | 开发库/框架 | HTML | 255 | 是 | 一个开源的网页视频播放器，会自动显示多个时点的视频缩略图，便于快速点击跳转。 | 381 |
| tarojs-router-next | [lblblong/tarojs-router-next](https://github.com/lblblong/tarojs-router-next) | 开发库/框架 | TypeScript | 253 | 是 | 小程序框架 Taro 的一个好用的路由库。 | 157 |
| QiLuo | [chelunfu/qiluo_admin](https://github.com/chelunfu/qiluo_admin) | 开发库/框架 | Rust | 252 | 待确认 | Rust 技术栈开发的网站管理后台，采用 Axum 框架 + Sea ORM。 | 372 |
| EBS Design | [ebs-integrator/ebs-design](https://github.com/ebs-integrator/ebs-design) | 开发库/框架 | TypeScript | 252 | 是 | 一个 React 组件库，设计很有现代感，目前还在积极开发中。 | 181 |
| Mail Studio | [wzc520pyfm/mail-studio](https://github.com/wzc520pyfm/mail-studio) | 开发库/框架 | TypeScript | 251 | 是 | 开源的可视化邮件编辑器，通过拖拽组件，生成响应式邮件模板，试用 Demo。 | 383 |
| react-exercise-playground | [fewismuch/react-playground](https://github.com/fewismuch/react-playground) | 开发库/框架 | HTML | 250 | 是 | 一个开源的 React 练习场（playground）。 | 277 |
| 纯 css 的 tooltip | [xurui3762791/tooltips](https://github.com/xurui3762791/tooltips) | 开发库/框架 | HTML | 248 | 是 | 纯 CSS 的气泡提示框。 | 58 |
| Ollama OCR for web | [dwqs/ollama-ocr](https://github.com/dwqs/ollama-ocr) | 开发库/框架 | Vue | 247 | 是 | 基于视觉大模型的开源 OCR 文字识别工具，自带 Web 前端。 另有一个类似的项目，基于 Gemini 的 OCR 识别。 | 333 |
| Vue TSX Admin | [manyuemeiquqi/vue-tsx-admin](https://github.com/manyuemeiquqi/vue-tsx-admin) | 开发库/框架 | TypeScript | 247 | 是 | 一款开源的后台管理系统的前端模版，基于 Vue3 + TSX。 | 285 |
| vdoing-template | [eryajf/vdoing-template](https://github.com/eryajf/vdoing-template) | 开发库/框架 | JavaScript | 239 | 是 | Vuepress 的一个模板库，通过 GitHub Actions，直接构建出一个静态博客。 | 218 |
| Jumble | [CodyTseng/jumble](https://github.com/CodyTseng/jumble) | 开发库/框架 | TypeScript | 230 | 是 | nostr 网络的开源 Web 客户端，专门用来浏览以 feed 内容为主的 relay 节点。 | 381 |
| 草梅 Auth | [CaoMeiYouRen/caomei-auth](https://github.com/CaoMeiYouRen/caomei-auth) | 开发库/框架 | TypeScript | 222 | 是 | 基于 Nuxt 框架的登录平台，支持 OAuth2.0 协议，有邮箱、用户名、手机、验证码、社交媒体等多种登录方式。 | 366 |
| vitepress-demo-plugin | [zh-lx/vitepress-demo-plugin](https://github.com/zh-lx/vitepress-demo-plugin) | 开发库/框架 | TypeScript | 221 | 是 | Vitepress 插件，支持在文档页面中插入 Vue/React/HTML 组件。 | 321 |
| UnoCssUi | [cherryful/unocss-ui](https://github.com/cherryful/unocss-ui) | 开发库/框架 | Vue | 217 | 是 | 一个基于 Vue3、UnoCSS、Tailwindcss 的组件库，原子化设计，没有任何依赖。 | 298 |
| Maze_Solver_Generator | [dmaydan/Maze_Solver_Generator](https://github.com/dmaydan/Maze_Solver_Generator) | 开发库/框架 | JavaScript | 201 | 是 | 一个在 &lt;canvas&gt; 元素上绘制和解决迷宫的 JavaScript 库。 | 46 |
| weird json | [DO-SAY-GO/WeirdJSON](https://github.com/DO-SAY-GO/WeirdJSON) | 开发库/框架 | JavaScript | 198 | 是 | 一个 JS 库，采用了一种与众不同的方法，通过将对象转成字符串，完成两个对象之间的深拷贝。（已迁移至 DO-SAY-GO/WeirdJSON） | 184 |
| UtilMeta | [utilmeta/utilmeta-py](https://github.com/utilmeta/utilmeta-py) | 开发库/框架 | Python | 198 | 待确认 | 一个用于快速生成 RESTful API 的 Python 框架。 | 289 |
| emaction | [emaction/emaction.frontend](https://github.com/emaction/emaction.frontend) | 开发库/框架 | JavaScript | 189 | 是 | 一个 Web Component，生成类似 GitHub 的 Emoji 反馈栏。 | 265 |
| snailjs | [BrunoBernardino/snailjs](https://github.com/BrunoBernardino/snailjs) | 开发库/框架 | TypeScript | 179 | 否 | 一个同时包括前端和后端的 Web 框架，采用 node + react，可以用作架构参考。（已归档） | 50 |
| u | [ananthakumaran/u](https://github.com/ananthakumaran/u) | 开发库/框架 | TypeScript | 176 | 是 | 一个 JS 库，用于 JSON 数据的序列化。特点是需要定义数据的规格（spec），所以序列化后的字符串非常小。 | 221 |
| Pictool | [chenshenhai/pictool](https://github.com/chenshenhai/pictool) | 开发库/框架 | TypeScript | 176 | 是 | 一个较为轻巧的前端 JS 库，用来处理图像效果。 | 72 |
| Ayanami | [KamiC6238/ayanami](https://github.com/KamiC6238/ayanami) | 开发库/框架 | TypeScript | 175 | 是 | 纯前端的像素编辑器，支持帧动画。 | 353 |
| AgentGuard | [dipampaul17/AgentGuard](https://github.com/dipampaul17/AgentGuard) | 开发库/框架 | JavaScript | 174 | 是 | 一个 JS 库，为 AI 操作设置费用限额，超出就中断进程。 | 360 |
| react-component-echarts | [dawiwt/react-component-echarts](https://github.com/dawiwt/react-component-echarts) | 开发库/框架 | JavaScript | 171 | 是 | Echarts 的 React 封装，各种配置项可以写成子组件的形式。 | 56 |
| TDesign uniapp | [novlan1/tdesign-uniapp](https://github.com/novlan1/tdesign-uniapp) | 开发库/框架 | Vue | 165 | 是 | 腾讯 TDesign 组件库的非官方 uniapp 适配，兼容 H5/微信小程序/支付宝小程序/APP 等。（已归档） | 372 |
| ScratchCard | [1587315093/scratch-card](https://github.com/1587315093/scratch-card) | 开发库/框架 | TypeScript | 164 | 是 | 一个刮刮卡的 React 组件。 | 276 |
| GPTs URL | [CH563/gpts-url](https://github.com/CH563/gpts-url) | 开发库/框架 | Astro | 163 | 待确认 | 一个开源的 Web 应用，用来搭建网络资源的分类网站，基于 Astro 框架，参见 Demo。（已迁移至 CH563/gpts-url） | 279 |
| OnePagent | [sligter/OnePagent](https://github.com/sligter/OnePagent) | 开发库/框架 | HTML | 163 | 是 | 开源的浏览器原生单文件 AI 智能体工作台，只需打开一个 HTML 文件，就能进行 AI 操作。 | 401 |
| tlsh-js | [idealista/tlsh-js](https://github.com/idealista/tlsh-js) | 开发库/框架 | JavaScript | 160 | 是 | 一个生成字符串哈希的 JavaScript 库。它的特点是，字符串越相似，或者重复同样的模式，生成的哈希也越相似，可以用来计算两个字符串的相似程度。 | 7 |
| k-colors.js | [ppzreboot/k-colors.js](https://github.com/ppzreboot/k-colors.js) | 开发库/框架 | TypeScript | 159 | 是 | 一个从图片提取主要颜色的 JS 库，底层是作者自己实现的 K-means 算法库。 | 317 |
| 潦草头像馆 | [xingxingc/stray_avatar](https://github.com/xingxingc/stray_avatar) | 开发库/框架 | Vue | 159 | 是 | 开源的微信小程序，生成随机头像。 | 365 |
| Youdeyiwu | [dafengzhen/youdeyiwu](https://github.com/dafengzhen/youdeyiwu) | 开发库/框架 | TypeScript | 156 | 否 | 一个开源的轻量级论坛，追求界面简洁和使用方便，后端使用 Java，前端使用 Next.js。 | 296 |
| CSS FlexCode | [xutao-o/css-flex-code](https://github.com/xutao-o/css-flex-code) | 开发库/框架 | TypeScript | 156 | 是 | 开源的 VS Code 插件，通过图标生成 flex、grid 布局的 CSS 代码。 | 343 |
| Vue Hooks Form | [beizhedenglong/vue-hooks-form](https://github.com/beizhedenglong/vue-hooks-form) | 开发库/框架 | TypeScript | 149 | 是 | Vue 3 的一个 Hook，用来制作表单。 | 133 |
| @webc.site/math | [webc-site/math](https://github.com/webc-site/math) | 开发库/框架 | JavaScript | 143 | 是 | 一个 Markdown 数学公式的渲染库，使用浏览器原生支持的 MathML Core，体积很小，渲染速度快，可以替代 KaTeX / MathJax。 | 400 |
| MiraPlayer | [miravideo/FFCreator](https://github.com/miravideo/FFCreator) | 开发库/框架 | JavaScript | 137 | 是 | 一个基于腾讯视频库 FFCreator 封装的前端视频播放器和编辑器组件。 | 220 |
| ai-teacher | [guojingwen/ai-teacher](https://github.com/guojingwen/ai-teacher) | 开发库/框架 | TypeScript | 135 | 是 | 一个 ChatGPT 的前端开发示例，可以当作代码参考。 | 280 |
| profileio | [acrlakshman/profileio](https://github.com/acrlakshman/profileio) | 开发库/框架 | TypeScript | 133 | 是 | 一个 GitHub Actions 模板工具，用来生成个人简历页面和 PDF 文件。 | 136 |
| Hexo theme cold stone | [xrr2016/hexo-theme-cold-stone](https://github.com/xrr2016/hexo-theme-cold-stone) | 开发库/框架 | HTML | 133 | 是 | Hexo 博客框架的一套样式主题。 | 74 |
| react-text | [franciscop/react-text](https://github.com/franciscop/react-text) | 开发库/框架 | TypeScript | 129 | 是 | 一个简单的 React 国际化解决方案。 | 36 |
| 涟漪鱼缸 | [SeanWong17/RippleAquarium](https://github.com/SeanWong17/RippleAquarium) | 开发库/框架 | TypeScript | 129 | 是 | 纯前端 WebGL 水族箱，鱼群会聚集、转向、互相避让，并有实时水面涟漪，代码开源。 | 402 |
| Foursmith VR | [foursmith/vr](https://github.com/foursmith/vr) | 开发库/框架 | TypeScript | 126 | 是 | 为手机和平面显示器打造的 VR 视频播放器。 | 405 |
| React Paint | [pengfeiw/react-paint](https://github.com/pengfeiw/react-paint) | 开发库/框架 | TypeScript | 125 | 是 | 使用 React 实现的开源 Windows 画板。 | 198 |
| Pixi Color Effects | [PixiColorEffects/pixi-color-effects](https://github.com/PixiColorEffects/pixi-color-effects) | 开发库/框架 | TypeScript | 124 | 是 | 一个 JS 库，提供各种图片滤镜。（已归档） | 197 |
| FingerMemory | [Werneror/FingerMemory](https://github.com/Werneror/FingerMemory) | 开发库/框架 | JavaScript | 112 | 是 | 五笔输入法的一个练习工具，可以根据训练者的情况，动态生成练习内容。 | 64 |
| Glance | [novoselrok/glance](https://github.com/novoselrok/glance) | 开发库/框架 | CSS | 109 | 是 | 一个很有意思的工具，使用 AI 找出代码最重要的部分，高亮显示。 | 277 |
| PVE Touch | [hanxi/pve-touch](https://github.com/hanxi/pve-touch) | 开发库/框架 | HTML | 105 | 是 | 为移动设备优化的 Proxmox VE 管理界面，方便通过手机管理虚拟机。 | 378 |
| Y-TOC | [struy-cn/Y-TOC](https://github.com/struy-cn/Y-TOC) | 开发库/框架 | Vue | 103 | 是 | 一个内容目录海报美化生成工具。 | 294 |
| iKeep | [brenner8023/iKeep](https://github.com/brenner8023/iKeep) | 开发库/框架 | Vue | 102 | 是 | 一个开源的时间规划微信小程序。（已归档） | 103 |
| network-avatar-picker | [eldimious/network-avatar-picker](https://github.com/eldimious/network-avatar-picker) | 开发库/框架 | JavaScript | 99 | 是 | 一个 JS 库，可以抓取各种社交媒体上面的用户头像。 | 61 |
| TypeScript MCP-MQTT SDK | [emqx/mcp-typescript-sdk](https://github.com/emqx/mcp-typescript-sdk) | 开发库/框架 | TypeScript | 97 | 否 | 这个库允许使用 MQTT 协议接入 MCP 服务器，方便 AI 直接操作物联网设备。 | 366 |
| Gemini Pro Chatbot | [bravekingzhang/gemini-pro-chatbot](https://github.com/bravekingzhang/gemini-pro-chatbot) | 开发库/框架 | TypeScript | 89 | 是 | 一个开源的谷歌 Gemini Pro 手机客户端，基于 React Native。 | 337 |
| vue-dark-switch | [dishait/vue-dark-switch](https://github.com/dishait/vue-dark-switch) | 开发库/框架 | Vue | 89 | 是 | 多合一的开箱即用 vue3 暗黑模式开关组件。 | 207 |
| hyperlane | [hyperlane-dev/hyperlane-quick-start](https://github.com/hyperlane-dev/hyperlane-quick-start) | 开发库/框架 | Rust | 88 | 待确认 | 一个轻量级、高性能的 Rust Web 服务端框架，简化现代 Web 服务开发。 | 377 |
| OpenAI 接口应用 | [KiritoCheng/openai-public](https://github.com/KiritoCheng/openai-public) | 开发库/框架 | CSS | 88 | 否 | 使用 Express 搭建的 Node.js 应用，用来连接 OpenAI API 进行聊天。代码开源。这是前端代码，另有后端代码。 | 251 |
| vscode-highlight-text | [Simon-He95/vscode-highlight-text](https://github.com/Simon-He95/vscode-highlight-text) | 开发库/框架 | TypeScript | 87 | 是 | 一个 VS Code 插件，可以自定义任意语言和框架的高亮规则。 | 298 |
| AI Image Generator | [amin2312/AI-Image-Generator](https://github.com/amin2312/AI-Image-Generator) | 开发库/框架 | Vue | 85 | 否 | 一款易于操作的图片生成器，可以本地部署，后端需要接入 Dall·E 和 Stable Diffusion。 | 298 |
| Hoa | [hoa-js/hoa](https://github.com/hoa-js/hoa) | 开发库/框架 | JavaScript | 85 | 否 | 一个受 Koa 和 Hono 启发的 JS 服务器框架，适用于 Cloudflare Worker。 | 375 |
| GalaSphere 2027 | [Dreamt-Deer-Waking-Fish/galasphere-2027](https://github.com/Dreamt-Deer-Waking-Fish/galasphere-2027) | 开发库/框架 | HTML | 83 | 是 | 3D 球体年会抽奖大屏，可离线使用。 | 424 |
| 成都市城市轨道交通线网规划 | [cmoseses/cmoseses.github.io](https://github.com/cmoseses/cmoseses.github.io) | 开发库/框架 | HTML | 81 | 是 | 成都市2021年7月6日公布了《城市轨道交通线网规划图》，但是不方便缩放操作。作者写了一个静态页面将其和百度地图结合，方便查看未来地铁是否经过了你的家门。 | 166 |
| vue-styled-components | [vue-styled-components/core](https://github.com/vue-styled-components/core) | 开发库/框架 | TypeScript | 81 | 是 | 一款类似 styled-components 的 CSS 工具，支持 vue 3。（已迁移至 vue-styled-components/core） | 299 |
| Gemini ChatUp | [loo-y/GeminiChatUp](https://github.com/loo-y/GeminiChatUp) | 开发库/框架 | TypeScript | 80 | 是 | 基于 Gemini Pro 和 Gemini Pro Vision API 的开源聊天应用。支持一键部署至 Vercel，需要 Gemini API Key。 | 287 |
| MetaToolkit | [ihmily/metatoolkit](https://github.com/ihmily/metatoolkit) | 开发库/框架 | Python | 77 | 待确认 | 一个 Python 库，向文件添加元信息，主要用来标识 AI 生成内容，符合新颁布的《人工智能生成合成内容标识办法》。 | 365 |
| impression.js | [vivaxy/impression](https://github.com/vivaxy/impression) | 开发库/框架 | JavaScript | 77 | 是 | 监测网页元素是否出现在视口内的 JS 库，用于监测广告的曝光。（已归档） | 59 |
| Pareto | [childrentime/pareto](https://github.com/childrentime/pareto) | 开发库/框架 | TypeScript | 74 | 是 | 一个轻量级 React SSR（服务端渲染）框架，比 next.js 更简单易用。 | 304 |
| 舒尔特方块游戏 | [jwenjian/schulte-grid](https://github.com/jwenjian/schulte-grid) | 开发库/框架 | Vue | 72 | 是 | 舒尔特方格是数字1-25随机分布在25个方格里面，用户按照从小到大的顺序，依次指出每个数字的位置，根据耗时判断注意力水平的高低，详见百度百科。这个游戏最好在手机上玩。 | 90 |
| fastgif | [samthor/fastgif](https://github.com/samthor/fastgif) | 开发库/框架 | HTML | 70 | 是 | 一个 webassembly 的 GIF 图片解析库，性能较好。另外还有一个 JS 的 GIF 解析库 gifuct-js，用法较友好。 | 22 |
| jelBAN.js | [Fcmam5/jelban-js](https://github.com/Fcmam5/jelban-js) | 开发库/框架 | TypeScript | 64 | 是 | 一个 JS 库，用来过滤 Email 地址，包括一次性地址和邮箱的地址别名。 | 258 |
| rc-leaflet | [Coder-JJ/rc-leaflet](https://github.com/Coder-JJ/rc-leaflet) | 开发库/框架 | TypeScript | 63 | 是 | 一个基于 Leaflet 地图引擎的 React 地图组件库。 | 68 |
| gossip | [qianxi0410/gossip](https://github.com/qianxi0410/gossip) | 开发库/框架 | TypeScript | 59 | 是 | 这个工具可以把 GitHub Issue 转成一个静态博客，内容和评论都存放在 issue 中。博客使用 next.js 开发，可以自动部署到 Vercel 或 GitHub... | 220 |
| Simple Pastebin | [yuxiaoy1/simple-pastebin](https://github.com/yuxiaoy1/simple-pastebin) | 开发库/框架 | Python | 52 | 待确认 | 简易版的 Pastebin，基于 Flask 框架，可供学习参考。 | 309 |
| BitMatrix | [cnwhy/BitMatrix](https://github.com/cnwhy/BitMatrix) | 开发库/框架 | TypeScript | 48 | 是 | 矩阵数据结构的 JavaScript 库，使用了底层的二进制接口，性能较好。 | 69 |
| fnMatch | [mrkev/fnMatch](https://github.com/mrkev/fnMatch) | 开发库/框架 | TypeScript | 39 | 是 | 一个让对象进行选择性解构赋值的 JS 库。 | 17 |
| 日全食 3D 模拟器 | [DophinL/solar-eclipse-2026-simulator](https://github.com/DophinL/solar-eclipse-2026-simulator) | 开发库/框架 | TypeScript | 37 | 是 | 在地图上模拟2026年8月12日的日全食，查看指定地点什么时候开始日食、食甚和结束，以及天空的样子。 | 408 |
| SVG 秀 | [coderPerseus/svg-frontend](https://github.com/coderPerseus/svg-frontend) | 开发库/框架 | TypeScript | 28 | 否 | 根据文字描述，生成 SVG 图片，并可以编辑，代码开源（前端和后端）。（已迁移至 coderPerseus/svg-frontend） | 342 |
| like-mysql | [LuKks/like-mysql](https://github.com/LuKks/like-mysql) | 开发库/框架 | JavaScript | 25 | 否 | 一个 Node.js 库，MySQL 数据库的 ORM 映射层，使用很简便，但是功能也比较少。 | 102 |
| kibana-eye | [CasterWx/kibana-eye](https://github.com/CasterWx/kibana-eye) | 开发库/框架 | Vue | 24 | 是 | ELK 平台（Elasticsearch，Logstash，Kibana）的定时任务管理工具，可以聚合处理日志，生成报表信息，通过邮件/钉钉等方式发送通知。 | 125 |
| message-box | [kingcc/message-box](https://github.com/kingcc/message-box) | 开发库/框架 | JavaScript | 24 | 是 | 一个 Web Component 的消息框组件。 | 179 |
| BakLab | [biliqiqi/baklab-web](https://github.com/biliqiqi/baklab-web) | 开发库/框架 | TypeScript | 20 | 是 | 一个开源的社区平台，将论坛发现功能和实时聊天互动结合在一起，标题链接是前端仓库，参考官网。 | 372 |
| Bootstrap React Logic | [dafengzhen/bootstrap-react-logic](https://github.com/dafengzhen/bootstrap-react-logic) | 开发库/框架 | TypeScript | 12 | 是 | 基于 BootStrap 封装的 React 组件库。（已归档） | 327 |
| js-sdsl | [ZLY201/js-sdsl](https://github.com/ZLY201/js-sdsl) | 开发库/框架 | TypeScript | 9 | 是 | 这个 JS 库提供各种高级数据结构，比如 Vector、Stack、Queue、LinkList 等等。（已归档） | 192 |
| AI Elements Vue | [cwandev/ai-elements-vue](https://github.com/cwandev/ai-elements-vue) | 开发库/框架 | Vue | 2 | 是 | 一个用于 AI 应用的前端组件库，将 AI Elements 组件库移植到 shadcn-vue。 | 371 |
| Press UI | [novlan1/press-ui](https://github.com/novlan1/press-ui) | 开发库/框架 | 未知 | 未知 | 待确认 | 基于 uni-app 的小程序组件库。（仓库不可访问） | 337 |
| solid | [ryansolid/solid](https://github.com/ryansolid/solid) | 开发库/框架 | 未知 | 未知 | 待确认 | 一个借鉴 React 思想和用法的前端框架，但是不使用虚拟 DOM，也没有那些复杂的 API，用起来比较轻盈。（仓库不可访问） | 122 |
| zlib 搜索器 | [zlib-searcher/zlib-searcher](https://github.com/zlib-searcher/zlib-searcher) | 开发库/框架 | 未知 | 未知 | 待确认 | 一个 z-library 的搜索器，需要本地起服务，然后你就能在本地搜索 z-library 了，参考 Demo1、Demo2。（仓库不可访问） | 238 |

## 自托管服务

| 名称 | GitHub | 工具类型 | 开发语言 | star 数 | 是否纯前端 | 简介 | 来源期号 |
| --- | --- | --- | --- | ---: | --- | --- | --- |
| frp | [fatedier/frp](https://github.com/fatedier/frp) | 自托管服务 | Go | 111289 | 否 | 一个反向代理服务器，可以让公网访问架设在内网的服务。 | 43 |
| Stirling-PDF | [Stirling-Tools/Stirling-PDF](https://github.com/Stirling-Tools/Stirling-PDF) | 自托管服务 | TypeScript | 99815 | 否 | 一个开源工具，用来完成各种 PDF 操作，基于 Web，需要自己架设。 | 312 |
| ChatGPT 中文网页版 | [ChatGPTNextWeb/NextChat](https://github.com/ChatGPTNextWeb/NextChat) | 自托管服务 | TypeScript | 88983 | 否 | 一个开源的 ChatGPT 中文网页版，做得非常精致，可以自己部署。这里是 Demo。（已迁移至 ChatGPTNextWeb/NextChat） | 277 |
| Netdata | [netdata/netdata](https://github.com/netdata/netdata) | 自托管服务 | Go | 82035 | 否 | Linux 服务器的一个开源的监控服务，功能非常强大。 | 157、420 |
| github-readme-stats | [anuraghazra/github-readme-stats](https://github.com/anuraghazra/github-readme-stats) | 自托管服务 | JavaScript | 79843 | 否 | 一个可以自己部署的服务，生成个人 GitHub 账户的统计，可以插在自述文件里面。这里还有另一个类似的服务。 | 120 |
| Coolify | [coollabsio/coolify](https://github.com/coollabsio/coolify) | 自托管服务 | PHP | 68661 | 否 | 一个开源的应用运行平台，相当于自己搭建一个 Heroku / Netlify / Vercel 替代品，各种应用可以轻松在上面运行。 | 315 |
| 麦默笔记 | [usememos/memos](https://github.com/usememos/memos) | 自托管服务 | Go | 65292 | 否 | 基于 Web 的个人笔记软件，需要自己搭建服务，可以实现与其他站点的聚合。 | 266 |
| pi-hole | [pi-hole/pi-hole](https://github.com/pi-hole/pi-hole) | 自托管服务 | Shell | 63034 | 否 | 一个基于树莓派的家用 DNS 服务器，自带屏蔽广告功能。 | 50 |
| MeiliSearch | [meilisearch/meilisearch](https://github.com/meilisearch/meilisearch) | 自托管服务 | Rust | 60321 | 否 | 一个开源的全文搜索软件，可以自己搭建服务，支持汉语搜索。 | 120 |
| Paperless-ngx | [paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) | 自托管服务 | Python | 49702 | 否 | 一个用来管理个人文档的开源软件，可以把 PDF、Office、图片文件等都放在里面，需要自己架设服务。 | 214 |
| 思源笔记 | [siyuan-note/siyuan](https://github.com/siyuan-note/siyuan) | 自托管服务 | TypeScript | 47834 | 否 | 国产的个人知识管理系统，主要用于个人笔记，功能很多。除了云端存储和多端同步收费，其他都是免费功能。 | 209 |
| copyparty | [9001/copyparty](https://github.com/9001/copyparty) | 自托管服务 | Python | 47748 | 否 | 一个 Python 程序，将目录变成文件服务器，可以查看文件，支持 http、webdav、ftp 等多种协议。 | 360 |
| Puter | [HeyPuter/puter](https://github.com/HeyPuter/puter) | 自托管服务 | TypeScript | 44403 | 否 | 一个开源的云桌面，需要自己架设，包含文件管理器、画笔、笔记本、照相机、Code 等组件，试用 demo。 | 377、386 |
| ToolJet | [ToolJet/ToolJet](https://github.com/ToolJet/ToolJet) | 自托管服务 | HTML | 41410 | 否 | 一个低代码框架，用来开发内部工具。部署到服务器后，它有一个 Web 界面，通过拖拽，就可以连接各种数据源，生成各种应用或管理面板。 | 210 |
| AdGuard | [AdguardTeam/AdGuardHome](https://github.com/AdguardTeam/AdGuardHome) | 自托管服务 | Go | 39544 | 否 | 美国一家创业公司发布家用 DNS 服务器，可以提供局域网的 DNS 服务，最大功能是自动屏蔽广告。它的软件是开源的，也可以安装在其他硬件上（比如树莓派）。 | 29 |
| Gitness | [harness/harness](https://github.com/harness/harness) | 自托管服务 | Go | 39163 | 否 | 最新出现的 GitHub 开源替代品，用于自己架设服务，托管代码。（已迁移至 harness/harness） | 273 |
| changedetection.io | [dgtlmoon/changedetection.io](https://github.com/dgtlmoon/changedetection.io) | 自托管服务 | Python | 36646 | 否 | 一个开源的服务，用来检测指定网页的某个部分是否发生变化。比如，网页上面的商品价格发生变化，它就会通知你。 | 336 |
| File Browser | [filebrowser/filebrowser](https://github.com/filebrowser/filebrowser) | 自托管服务 | Go | 35797 | 否 | 一个开源工具，提供一个 Web 界面，浏览和操作本地文件。（已归档） | 317 |
| Nginx Proxy Manager | [NginxProxyManager/nginx-proxy-manager](https://github.com/NginxProxyManager/nginx-proxy-manager) | 自托管服务 | JavaScript | 35105 | 否 | 这个开源工具使用 Web 界面，管理 Nginx 反向代理，并自动开启 SSL 证书，参见介绍文章。 | 399 |
| Tabby | [TabbyML/tabby](https://github.com/TabbyML/tabby) | 自托管服务 | Rust | 33921 | 否 | GitHub Copilot 的开源替代品，AI 代码助手，可以自己架设，并且离线使用。它还提供 Web 界面，根据指令生成代码。（已归档） | 258 |
| hoarder | [karakeep-app/karakeep](https://github.com/karakeep-app/karakeep) | 自托管服务 | TypeScript | 31495 | 否 | 一个自托管的书签应用，有 Web 端和手机端，可以用 AI 自动生成内容标签。（已迁移至 karakeep-app/karakeep） | 342 |
| Karakeep | [karakeep-app/karakeep](https://github.com/karakeep-app/karakeep) | 自托管服务 | TypeScript | 31495 | 否 | 一个自搭建的书签 App，提供全文搜索和 AI 自动分类标签，参见介绍文章。 | 348 |
| Repo Tokens | [nanocoai/nanoclaw](https://github.com/nanocoai/nanoclaw) | 自托管服务 | TypeScript | 31353 | 否 | 一个 GitHub Action，为你的仓库添加一个图形标签（上图），显示该仓库相当于多少 Token，用来大模型的计算量。（已迁移至 nanocoai/nanoclaw） | 388 |
| ArchiveBox | [ArchiveBox/ArchiveBox](https://github.com/ArchiveBox/ArchiveBox) | 自托管服务 | Python | 29258 | 否 | 网页离线储存工具，可以将一个网页的所有资源（HTML、JS、 图片、PDF 等）都下载下来，打包成 Web Archive 格式。（已迁移至 ArchiveBox/ArchiveBox） | 52 |
| ArchiveBox | [ArchiveBox/ArchiveBox](https://github.com/ArchiveBox/ArchiveBox) | 自托管服务 | Python | 29258 | 否 | 一个将网页存档的工具，可以将 HTML、CSS、JS、图片、媒体文件都保存下来，供日后查看。这里是教程。 | 144 |
| Beszel | [henrygd/beszel](https://github.com/henrygd/beszel) | 自托管服务 | Go | 28401 | 否 | 轻量级服务器监控工具，带有 Web 界面，参考介绍文章。 | 364、409 |
| invidious | [iv-org/invidious](https://github.com/iv-org/invidious) | 自托管服务 | Crystal | 26448 | 否 | Youtube 的开源前端，等于为 Youtube 换了皮肤，可以自己搭建实例。（已迁移至 iv-org/invidious） | 87 |
| monica | [monicahq/monica](https://github.com/monicahq/monica) | 自托管服务 | PHP | 26146 | 否 | 一个个人的 CRM（客户关系管理）系统，可以自己架设服务，管理你的所有人际关系。 | 93 |
| Navidrome Music Server | [navidrome/navidrome](https://github.com/navidrome/navidrome) | 自托管服务 | Go | 25549 | 否 | 开源的音乐流媒体服务器，提供 Web 管理界面，可以用来管理自己的音乐文件。 | 204 |
| OpenWork | [different-ai/openwork](https://github.com/different-ai/openwork) | 自托管服务 | TypeScript | 24881 | 否 | Claude 公司新产品 CoWork 的开源替代品，让普通用户不编程，就能完成文件操作，定位就是“Claude Code 的非编程版”。 另有一个类似项目 Open Cla... | 382 |
| listmonk | [knadh/listmonk](https://github.com/knadh/listmonk) | 自托管服务 | Go | 24843 | 否 | 一个开源的新闻邮件和邮件列表发送服务，带有管理后台。 | 69、178 |
| Pangolin | [fosrl/pangolin](https://github.com/fosrl/pangolin) | 自托管服务 | TypeScript | 24396 | 否 | 一个带有 Web 界面的反向代理服务器，用于从公网访问内网服务，开源的 Cloudflare Tunnel 替代品。 | 357 |
| SafeLine（雷池） | [chaitin/SafeLine](https://github.com/chaitin/SafeLine) | 自托管服务 | Go | 23717 | 否 | 开源的 WAF（应用程序防火墙），挡在网站之前对 Web 流量进行安全清洗。 | 260 |
| matomo | [matomo-org/matomo](https://github.com/matomo-org/matomo) | 自托管服务 | PHP | 22123 | 否 | 网站访问统计工具，类似 Google Analytics，代码开源，可以自己部署服务。 | 63 |
| FunASR | [modelscope/FunASR](https://github.com/modelscope/FunASR) | 自托管服务 | Python | 21400 | 否 | 阿里通义实验室开源的工业级语音识别工具包，最近推出了桌面语音输入法工具。 另有两个基于它的衍生工具。 | 398 |
| Linkwarden | [linkwarden/linkwarden](https://github.com/linkwarden/linkwarden) | 自托管服务 | TypeScript | 20838 | 否 | 一个开源的桌面程序，用来管理网络书签。 | 272 |
| DocuSeal | [docusealco/docuseal](https://github.com/docusealco/docuseal) | 自托管服务 | Ruby | 19408 | 否 | 创建、填写、签名数字文档的在线工具，代码开源。 | 271 |
| LibreTranslate | [LibreTranslate/LibreTranslate](https://github.com/LibreTranslate/LibreTranslate) | 自托管服务 | Python | 18200 | 否 | 一个开源的、可以自己架设的机器翻译服务，支持多种语言的互相翻译，包括中文。（已迁移至 LibreTranslate/LibreTranslate） | 143 |
| Cloud Mail | [maillab/cloud-mail](https://github.com/maillab/cloud-mail) | 自托管服务 | JavaScript | 17252 | 否 | 基于 Cloudflare 的一站式邮箱服务平台。只需要一个域名，就可以搭建自己的邮箱服务，可部署到 Cloudflare Workers。 | 417 |
| Stalwart | [stalwartlabs/stalwart](https://github.com/stalwartlabs/stalwart) | 自托管服务 | Rust | 17225 | 否 | 开源的一体化全功能邮件服务器，可以将服务器用来收发邮件。（已迁移至 stalwartlabs/stalwart） | 425 |
| Docs | [suitenumerique/docs](https://github.com/suitenumerique/docs) | 自托管服务 | TypeScript | 17055 | 否 | 一个开源的内容管理系统，支持多人实时协作，需要自搭建。 | 371 |
| Postal | [postalserver/postal](https://github.com/postalserver/postal) | 自托管服务 | Ruby | 17044 | 否 | 一个开源的电子邮件服务器，自带 Web 界面。 | 293 |
| PanSou | [fish2018/pansou](https://github.com/fish2018/pansou) | 自托管服务 | Go | 15700 | 否 | 开源的网盘资源搜索 API 服务，提供聚合搜索服务，需要自己架设。 | 360 |
| Mail-in-a-Box | [mail-in-a-box/mailinabox](https://github.com/mail-in-a-box/mailinabox) | 自托管服务 | Python | 15494 | 否 | 一个封装好的邮件服务器，简单安装就能提供你自己的电子邮件服务。 | 302 |
| onedev | [theonedev/onedev](https://github.com/theonedev/onedev) | 自托管服务 | Java | 15439 | 否 | 一个 GitLab 的替代品，DevOps 平台，带有 Git 版本管理、issue 追踪、Pull Request、持续集成等功能。 | 96、174、226 |
| Nitter | [zedeus/nitter](https://github.com/zedeus/nitter) | 自托管服务 | Nim | 14435 | 否 | 该网站是一个开源的推特 Web 客户端，参见代码仓库。同时提供推特用户的 RSS，可以通过下面网址获取指定用户的 RSS：`https://nitter.net/[usern...（已归档） | 91 |
| SearX | [searx/searx](https://github.com/searx/searx) | 自托管服务 | Python | 13569 | 否 | SearX 是一个开源的搜索代理，可以自己架设谷歌实例，查看 demo 和实例列表。（已迁移至 searx/searx） | 84 |
| nango | [NangoHQ/nango](https://github.com/NangoHQ/nango) | 自托管服务 | TypeScript | 13553 | 否 | 一个开源的 Web 服务，自动获取和管理各种 OAuth 认证的 token，可以自己架设。 | 251 |
| Planka | [plankanban/planka](https://github.com/plankanban/planka) | 自托管服务 | JavaScript | 12764 | 否 | 一个 Trello 的开源替代品，可以自己搭建，进行项目管理。 | 306 |
| OwnCast | [owncast/owncast](https://github.com/owncast/owncast) | 自托管服务 | Go | 11780 | 否 | 一个可以自己搭建的开源流媒体服务，用作视频的在线播放。 | 139 |
| linkding | [sissbruecker/linkding](https://github.com/sissbruecker/linkding) | 自托管服务 | Python | 11561 | 否 | 一个自己架设的网址书签服务。 | 93 |
| whoogle-search | [benbusby/whoogle-search](https://github.com/benbusby/whoogle-search) | 自托管服务 | Python | 11537 | 否 | 一个自己架设的搜索引擎，抓取谷歌的结果，无广告，不追踪用户。使用 Python 语言编写。（已归档） | 108 |
| Pocket ID | [pocket-id/pocket-id](https://github.com/pocket-id/pocket-id) | 自托管服务 | Go | 11234 | 否 | 一个需要自搭建的 OIDC 身份认证服务，支持 Passkey 无密码登录，设置参考这篇文章。 | 387 |
| SenseVoice | [QwenAudio/SenseVoice](https://github.com/QwenAudio/SenseVoice) | 自托管服务 | C | 10001 | 否 | Open-source SenseVoiceSmall model for Mandarin, Cantonese, English, Japanese, and Korea...（已迁移至 QwenAudio/SenseVoice） | 398 |
| Tipi | [runtipi/runtipi](https://github.com/runtipi/runtipi) | 自托管服务 | TypeScript | 9768 | 否 | 一个家庭服务器的管理界面，集成了许多服务（比如流媒体、代码托管、BT 下载等等）。只要点击一个服务，就会启动一个容器来运行它。（已迁移至 runtipi/runtipi） | 232 |
| highlight.io | [highlight/highlight](https://github.com/highlight/highlight) | 自托管服务 | TypeScript | 9404 | 否 | 一个前端页面报错的监控平台，需要自己搭建，类似于 sentry，但是功能更强大一些。 | 259、366 |
| CORS Anywhere | [Rob--W/cors-anywhere](https://github.com/Rob--W/cors-anywhere) | 自托管服务 | JavaScript | 9364 | 否 | 脚本的跨域请求，需要对方服务器支持 CORS，否则就很麻烦。这个工具是一个 CORS 代理，需要自己架设，然后轻松将任何跨域请求变成同域请求。 | 155 |
| librephotos | [LibrePhotos/librephotos](https://github.com/LibrePhotos/librephotos) | 自托管服务 | TypeScript | 8253 | 否 | 一个自托管的相册应用，后端是 Django，前端是 React。 | 141 |
| 语析 | [xerrors/Yuxi](https://github.com/xerrors/Yuxi) | 自托管服务 | Python | 7891 | 否 | 基于大模型，进行知识库管理与生成知识图谱的工具。（已迁移至 xerrors/Yuxi） | 340 |
| WatchYourLAN | [aceberg/WatchYourLAN](https://github.com/aceberg/WatchYourLAN) | 自托管服务 | Go | 7684 | 否 | 一个开源的网页应用，用来扫描局域网的 IP 分配，可以发送主机上线和掉线的通知。 | 341 |
| Stack | [hexclave/hexclave](https://github.com/hexclave/hexclave) | 自托管服务 | TypeScript | 6906 | 否 | 开源的用户管理解决方案，自带前端组件和管理后台。（已迁移至 hexclave/hexclave） | 310 |
| FunClip | [modelscope/FunClip](https://github.com/modelscope/FunClip) | 自托管服务 | Python | 6735 | 否 | FunASR-powered video transcription, subtitle generation, and LLM-assisted clipping tool... | 398 |
| Photoview | [photoview/photoview](https://github.com/photoview/photoview) | 自托管服务 | Go | 6584 | 否 | 一个开源 Web 相册程序，Go 语言写的，使用 Docker 安装，可以用来快速架设个人相册。 | 198 |
| Papercups | [papercups-io/papercups](https://github.com/papercups-io/papercups) | 自托管服务 | Elixir | 6123 | 否 | 一个可以自己架设的开源服务，在网页上插入聊天窗口，并可以集成 Slack，即在 Slack 上与网站访问者对话。 | 152 |
| AigcPanel | [modstart-lib/aigcpanel](https://github.com/modstart-lib/aigcpanel) | 自托管服务 | TypeScript | 5949 | 否 | 开源的 AI 数字人生成工具。 | 343 |
| remark42 | [umputun/remark42](https://github.com/umputun/remark42) | 自托管服务 | Go | 5665 | 是 | 开源的评论服务，可以用来为静态网页加上留言功能。 | 117、146 |
| Isso | [isso-comments/isso](https://github.com/isso-comments/isso) | 自托管服务 | Python | 5315 | 否 | Python 语言开发的网站留言系统，类似于 Disqus。 | 384 |
| Kener | [rajnandan1/kener](https://github.com/rajnandan1/kener) | 自托管服务 | TypeScript | 5312 | 否 | 一个自托管的状态页，用来监控指定网站是否正常在线。类似工具还有 Uptime Kuma。 | 338 |
| whodb | [clidey/whodb](https://github.com/clidey/whodb) | 自托管服务 | Go | 5089 | 否 | 一个基于浏览器的数据库管理工具，支持 Postgres、MySQL、SQLite、MongoDB、 Redis。 | 322 |
| Scraperr | [jaypyles/Scraperr](https://github.com/jaypyles/Scraperr) | 自托管服务 | TypeScript | 4898 | 否 | 网络爬虫的 Web 控制台。（已归档） | 348 |
| 13ft | [wasi-master/13ft](https://github.com/wasi-master/13ft) | 自托管服务 | Python | 4805 | 否 | 一个开源网站，可以抓取付费墙后面的网页内容，需要自搭建。 | 420 |
| EdgeEver | [tianma-if/edgeever](https://github.com/tianma-if/edgeever) | 自托管服务 | TypeScript | 4648 | 否 | 部署在 Cloudflare 的免费开源笔记应用。 | 403 |
| open-compute | [elliothux/open-compute](https://github.com/elliothux/open-compute) | 自托管服务 | Rust | 4579 | 否 | Cloudflare Workers 的开源兼容平台，让 worker 脚本不用修改就能跑在自己的机器上。 | 414 |
| Black Candy | [blackcandy-org/blackcandy](https://github.com/blackcandy-org/blackcandy) | 自托管服务 | Ruby | 4461 | 否 | 一个自搭建的音乐流媒体服务器，自带手机和 Web 客户端，相当于自己的云音乐平台。 | 332 |
| Personal Management System | [Volmarg/personal-management-system](https://github.com/Volmarg/personal-management-system) | 自托管服务 | PHP | 4220 | 否 | 一个 Web 开源应用，可以自己搭建服务，将个人信息（笔记、代码事项、密码、日程安排、联系人等等）放在一个地方管理。 | 140 |
| wanderer | [open-wanderer/wanderer](https://github.com/open-wanderer/wanderer) | 自托管服务 | Go | 4118 | 否 | 一个管理 GPS 路径的开源工具，需要自己架设服务。（已迁移至 open-wanderer/wanderer） | 312 |
| 远程浏览器 | [BrowserBox/BrowserBox](https://github.com/BrowserBox/BrowserBox) | 自托管服务 | Shell | 3946 | 否 | 该网站提供免费的远程浏览器，用户可以在本地浏览器里面打开远程浏览器，再通过后者访问网站。该站的代码开源。（已迁移至 BrowserBox/BrowserBox） | 87 |
| CloudBrowser | [BrowserBox/BrowserBox](https://github.com/BrowserBox/BrowserBox) | 自托管服务 | Shell | 3946 | 否 | 开源的云浏览器。用户可以在浏览器里面，打开另一个运行在云端的浏览器。（已迁移至 BrowserBox/BrowserBox） | 118 |
| Pushpin | [fastly/pushpin](https://github.com/fastly/pushpin) | 自托管服务 | Rust | 3894 | 否 | 一个 C++ 写的反向代理服务器，能够轻松实现 WebSocket、HTTP 流通信、HTTP 长轮询服务。（已迁移至 fastly/pushpin） | 171 |
| RethinkDNS | [serverless-dns/serverless-dns](https://github.com/serverless-dns/serverless-dns) | 自托管服务 | JavaScript | 3861 | 否 | 一个开源的 DNS 服务器，可以部署在 Serverless 环境（比如 Cloudflare worker）。 | 396 |
| AI Video Transcriber | [wendy7756/AI-Video-Transcriber](https://github.com/wendy7756/AI-Video-Transcriber) | 自托管服务 | Python | 3483 | 否 | AI 视频转录&翻译&总结工具，支持YouTube、Tiktok、B 站等30+平台。代码开源，需要自己搭建前后端。 | 364 |
| Flow | [pacexy/flow](https://github.com/pacexy/flow) | 自托管服务 | TypeScript | 3398 | 否 | 一款基于浏览器的 Epub 阅读器，可以自己部署。 | 306 |
| File Viewer | [flyfish-dev/file-viewer](https://github.com/flyfish-dev/file-viewer) | 自托管服务 | TypeScript | 3362 | 否 | 前端的文件预览组件，无需服务端转码，在网页预览各种文件内容，支持200多种文件扩展名。 | 402 |
| LinkAce | [Kovah/LinkAce](https://github.com/Kovah/LinkAce) | 自托管服务 | PHP | 3359 | 否 | 一个自托管的网络书签应用。 | 140 |
| Doory | [shaongitbd/doory](https://github.com/shaongitbd/doory) | 自托管服务 | TypeScript | 3281 | 否 | 浏览器里的平面设计工具，目标是成为开源的 Canva 替代品。目前，内置的模板较少，只有10个。 | 415 |
| MiroTalk | [miroslavpejic85/mirotalksfu](https://github.com/miroslavpejic85/mirotalksfu) | 自托管服务 | JavaScript | 3191 | 否 | 基于浏览器 WebRTC 的在线视频通信开源解决方案，链接是多人视频会议版本，另有点对点通信版本、一对一通信版本。 | 360 |
| Kill the Newsletter! | [leafac/kill-the-newsletter](https://github.com/leafac/kill-the-newsletter) | 自托管服务 | TypeScript | 3152 | 否 | 一个开源服务，可以将新闻邮件，转为 RSS feed 输出。用户可以自己架设服务，也可以试用作者架设的 demo。 | 181 |
| Tianji | [msgbyte/tianji](https://github.com/msgbyte/tianji) | 自托管服务 | TypeScript | 3136 | 否 | 一个开源工具，网站流量分析 + 业务监控告警 + 服务器监控三合一，三种服务做在了一起。 | 284 |
| Gokapi | [Forceu/Gokapi](https://github.com/Forceu/Gokapi) | 自托管服务 | Go | 3095 | 否 | 一个自托管的文件分享服务，只有管理员才能上传。 | 366 |
| MySpeed | [gnmyt/MySpeed](https://github.com/gnmyt/MySpeed) | 自托管服务 | JavaScript | 3074 | 否 | 可以自己架设的网络测速工具。 | 326 |
| HubProxy | [sky22333/hubproxy](https://github.com/sky22333/hubproxy) | 自托管服务 | Go | 3068 | 否 | 基于 Go 语言的自托管应用，提供 Docker 和 GitHub 的加速服务。 | 357 |
| undb | [undb-io/undb](https://github.com/undb-io/undb) | 自托管服务 | TypeScript | 2967 | 否 | 一个无代码数据库操作界面，数据保存在一个文件里面。（已归档；已迁移至 undb-io/undb） | 258 |
| BoxLite | [boxlite-ai/boxlite](https://github.com/boxlite-ai/boxlite) | 自托管服务 | TypeScript | 2793 | 否 | 一个 Python 库，可以在脚本中运行一个微型虚拟机，提供硬件隔离。（已迁移至 boxlite-ai/boxlite） | 379 |
| Cusdis | [djyde/cusdis](https://github.com/djyde/cusdis) | 自托管服务 | TypeScript | 2771 | 否 | 一个可以自己搭建的网页评论系统，类似于 Disqus。（已归档） | 157 |
| Fusion | [0x2E/fusion](https://github.com/0x2E/fusion) | 自托管服务 | Go | 2482 | 否 | 一个轻量、简洁的 RSS 聚合和阅读器，使用 Go + Svelte 开发。 | 296 |
| Telegram Files | [jarvis2f/telegram-files](https://github.com/jarvis2f/telegram-files) | 自托管服务 | Java | 2453 | 否 | 开源的 Telegram 文件下载器，支持多频道、多账户同时下载。 | 341 |
| DooringX | [H5-Dooring/dooringx](https://github.com/H5-Dooring/dooringx) | 自托管服务 | TypeScript | 2382 | 否 | 一个开源的可视化搭建框架，可以自己架设低代码平台，用来快速制作 H5 页面。 | 190 |
| NodeTube | [mayeaux/nodetube](https://github.com/mayeaux/nodetube) | 自托管服务 | JavaScript | 2373 | 否 | 一个可以自己架设的 Youtube 替代品，可以上传视频在网页观看，基于 Node.js。 | 94 |
| Huntly | [lcomplete/huntly](https://github.com/lcomplete/huntly) | 自托管服务 | TypeScript | 2352 | 否 | 一款自托管的信息管理工具，可以订阅 RSS 和自动保存浏览过的网页，支持多维度的分类和搜索。 | 246 |
| simple-one-api | [fruitbars/simple-one-api](https://github.com/fruitbars/simple-one-api) | 自托管服务 | Go | 2337 | 否 | 一个需要自己搭建的服务，将国产 AI 模型统一适配为 OpenAI API，即统一了接口，目前支持讯飞星火、百度千帆、腾讯混元。 | 303 |
| cloudflare-ai-web | [Jazee6/cloudflare-ai-web](https://github.com/Jazee6/cloudflare-ai-web) | 自托管服务 | TypeScript | 2192 | 否 | 通过免费的 Cloudflare Worker，搭建一个你自己的 AI 平台，支持切换多个 AI 模型，试用 Demo。 | 284 |
| Ech0 | [lin-snow/Ech0](https://github.com/lin-snow/Ech0) | 自托管服务 | Go | 2158 | 否 | 一个开源的个人微博平台，查看 demo。 | 356 |
| 云策文档 | [fantasticit/think](https://github.com/fantasticit/think) | 自托管服务 | TypeScript | 2139 | 否 | 一款开源知识管理工具，可以自己部署。通过独立的知识库空间，结构化地组织在线协作文档，支持多人协作文档。 | 207 |
| Vince | [vinceanalytics/vince](https://github.com/vinceanalytics/vince) | 自托管服务 | Go | 2009 | 否 | 网站流量统计分析工具，Google Analytics 的自托管替代品。 | 353 |
| CUPS Web | [hanxi/cups-web](https://github.com/hanxi/cups-web) | 自托管服务 | Go | 1915 | 否 | 网页版打印机管理工具，通过浏览器远程控制打印机，支持多用户、打印记录追踪等功能。 | 394 |
| reminiscence | [kanishka-linux/reminiscence](https://github.com/kanishka-linux/reminiscence) | 自托管服务 | JavaScript | 1858 | 否 | 一个架设在本地的网络书签管理系统，会自动抓取书签内容，并生成标签和摘要，使用 Django 框架开发。 | 24 |
| snibox | [snibox/snibox](https://github.com/snibox/snibox) | 自托管服务 | Ruby | 1807 | 否 | 开源的代码片段管理的服务，类似 GitHub Gists。 | 14 |
| OpeniLink Hub | [openilink/openilink-hub](https://github.com/openilink/openilink-hub) | 自托管服务 | Go | 1629 | 否 | 开源的微信机器人消息管理平台，自带应用市场，通过点击安装应用，给微信 Bot 加功能。 另有一个类似项目 wxWebHook，通过 WebHook 向微信用户发消息。 | 391 |
| droppy | [silverwind/droppy](https://github.com/silverwind/droppy) | 自托管服务 | JavaScript | 1613 | 否 | 一个可以自己架设的网盘服务，适合搭建在内网，从 Web 界面上传和下载文件。（已归档） | 103 |
| EdgeChat | [aozorae/Edgechat](https://github.com/aozorae/Edgechat) | 自托管服务 | JavaScript | 1537 | 否 | 基于 Cloudflare 的开源自部署聊天系统，支持群聊与私信，可以与 Telegram 群组双向同步消息。 | 414 |
| Pingap | [vicanso/pingap](https://github.com/vicanso/pingap) | 自托管服务 | Rust | 1507 | 否 | 一个 Rust 语言开发的反向代理服务器，类似于 nginx，内置各种插件（身份验证、安全、流量控制、内容修改等）。 | 373 |
| GitHub Pages URL Shortener | [nelsontky/gh-pages-url-shortener](https://github.com/nelsontky/gh-pages-url-shortener) | 自托管服务 | HTML | 1415 | 是 | 使用 GitHub Pages 托管你自己的短网址服务，不需要后端和数据库，非常有创意的小工具。 | 135 |
| remoteStorage | [FrigadeHQ/remote-storage](https://github.com/FrigadeHQ/remote-storage) | 自托管服务 | TypeScript | 1402 | 否 | 这个库可以在多台设备、多个浏览器之间，同步浏览器 localStorage 的内容，需要自己架设一台服务器。 | 312 |
| Atlas | [karam-ajaj/atlas](https://github.com/karam-ajaj/atlas) | 自托管服务 | JavaScript | 1354 | 否 | 一个 Docker 容器，扫描当前网络，图形化显示网络节点信息。 | 367 |
| MyTube | [franklioxygen/MyTube](https://github.com/franklioxygen/MyTube) | 自托管服务 | TypeScript | 1328 | 否 | 一个需要自搭建的 Web 服务，用来下载与管理 Youtube/Bilibili 两大平台的视频。 | 375 |
| PicImpact | [VoidLumi/PicImpact](https://github.com/VoidLumi/PicImpact) | 自托管服务 | TypeScript | 1320 | 否 | 一个 Web 相册程序，基于 Next.js。（已迁移至 VoidLumi/PicImpact） | 302 |
| PortNote | [crocofied/PortNote](https://github.com/crocofied/PortNote) | 自托管服务 | TypeScript | 1253 | 否 | 一个自托管的仪表盘，列出被各种服务占用的本地端口。与 Compose 文件结合后，可以启动/停止 Docker 容器，参见介绍文章。 | 367 |
| Bilibili History Analyzer | [LifeArchiveProject/HistoryHub](https://github.com/LifeArchiveProject/HistoryHub) | 自托管服务 | Python | 1242 | 否 | B 站历史观看记录管理工具，可以保存观看记录，支持视频下载、数据分析、AI 摘要等功能，采用 Python + SQLite 开发，分为前端和后端。（已迁移至 LifeArchiveProject/HistoryHub） | 343 |
| fabritor | [sleepy-zone/fabritor-web](https://github.com/sleepy-zone/fabritor-web) | 自托管服务 | TypeScript | 1197 | 否 | 一款基于 fabric.js 的创意图片编辑器，支持自己部署。 | 285 |
| Pho | [fregie/pho](https://github.com/fregie/pho) | 自托管服务 | Dart | 1181 | 否 | 一个开源的安卓相册应用，可以将照片同步到多种协议（smb、webdav、nfs）的网络储存。 | 255 |
| ScrapeServ | [goodreasonai/ScrapeServ](https://github.com/goodreasonai/ScrapeServ) | 自托管服务 | Python | 1174 | 否 | 一个抓取网页截图的服务器，需要自己架设，通过 API 调用。 | 385 |
| File Wizard | [LoredCast/filewizard](https://github.com/LoredCast/filewizard) | 自托管服务 | Python | 1138 | 否 | 一个自托管的、基于 Web 的常见文件格式转换服务，还支持图像 OCR、音频转文字。 | 404 |
| 知了 | [mebtte/cicada](https://github.com/mebtte/cicada) | 自托管服务 | TypeScript | 1115 | 否 | 一个开源的 Web 音乐服务，需要自己架设在服务器或本地，可供多人使用，参见介绍。 | 237 |
| Github Old Feed | [wangrongding/SuperHive](https://github.com/wangrongding/SuperHive) | 自托管服务 | TypeScript | 1098 | 否 | 一个油猴脚本，恢复 GitHub 首页的旧版 feed，查看自己关注的人的动态。（已迁移至 wangrongding/SuperHive） | 271 |
| examor | [codeacme17/examor](https://github.com/codeacme17/examor) | 自托管服务 | TypeScript | 1071 | 否 | 这个工具允许用户上传文档，它会根据这些文档生成各种问答题，可以用来面试、教学和复习。它代码开源，需要用户自己搭建服务。 | 269 |
| Rote | [Rabithua/Rote](https://github.com/Rabithua/Rote) | 自托管服务 | TypeScript | 1056 | 否 | 开源的 Web 笔记软件，需要自己架设。 | 379 |
| 云图 | [qazzxxx/cloudimgs](https://github.com/qazzxxx/cloudimgs) | 自托管服务 | JavaScript | 1003 | 否 | 一个极简风格的图床，可以搭建到自己的 NAS，提供灵活的 API。 | 380 |
| Statusnook | [goksan/statusnook](https://github.com/goksan/statusnook) | 自托管服务 | Go | 989 | 否 | 一个需要自己部署的服务，用来架设一个简单的网站，检查指定网址是否在线。 | 339 |
| osmos::feed | [osmoscraft/osmosfeed](https://github.com/osmoscraft/osmosfeed) | 自托管服务 | TypeScript | 989 | 是 | 一个通过 GitHub Actions 自动更新的 RSS 阅读器，每次更新后会发布成 GitHub Pages 的静态网页。 | 159 |
| ApFree WiFiDog | [liudf0716/apfree-wifidog](https://github.com/liudf0716/apfree-wifidog) | 自托管服务 | C | 947 | 否 | 路由器操作系统 OpenWRT 的一个模块，用来为自己架设的 WiFi 服务提供认证。 | 291 |
| Espial | [jonschoning/espial](https://github.com/jonschoning/espial) | 自托管服务 | Haskell | 938 | 否 | 一个自己架设的 Web 书签服务，支持多账户使用，底层使用 Sqlite3 数据库。 | 138 |
| Web Archive | [Ray-D-Song/web-archive](https://github.com/Ray-D-Song/web-archive) | 自托管服务 | TypeScript | 933 | 否 | 网页收藏备份的 Web 应用，基于 Cloudflare Worker，数据保存在 Cloudflare。 | 323 |
| caddy-waf | [fabriziosalmi/caddy-waf](https://github.com/fabriziosalmi/caddy-waf) | 自托管服务 | Go | 907 | 否 | Web 服务器软件 Caddy 的应用防火墙（waf）插件，支持正则规则和 IP/DNS/ASN/国家黑名单来阻拦恶意请求。 | 412 |
| LightMirrors | [NoCLin/LightMirrors](https://github.com/NoCLin/LightMirrors) | 自托管服务 | Python | 685 | 否 | 一个开源的软件包缓存镜像站工具，用于在内网加速软件包下载和镜像拉取，目前支持 DockerHub、PyPI、PyTorch、NPM 等镜像缓存服务，需要自己架设。 | 291 |
| Agreper | [Demindiro/agreper](https://github.com/Demindiro/agreper) | 自托管服务 | Python | 653 | 否 | 一个最简化的论坛程序，号称不需要 JS，使用 Python 写的。 | 236 |
| QM-Music | [chenqimiao/qm-music](https://github.com/chenqimiao/qm-music) | 自托管服务 | Java | 585 | 否 | 基于 Subsonic 的私有云音乐服务器，采用 Docker 部署，兼容各种 Subsonic 客户端。 | 377 |
| QBin | [Quick-Bin/qbin](https://github.com/Quick-Bin/qbin) | 自托管服务 | JavaScript | 573 | 否 | 开源的在线文本编辑与分享服务，可以用作个人的文本、代码、图片、视频分享网站。 | 347 |
| Euterpe | [ironsmile/euterpe](https://github.com/ironsmile/euterpe) | 自托管服务 | Go | 572 | 否 | 一个开源的音乐流媒体服务器，带有 Web 管理界面，可以架设在家里，然后外出时连上它听音乐。 | 184 |
| Corvus | [corvus-gateway/corvus](https://github.com/corvus-gateway/corvus) | 自托管服务 | Go | 474 | 否 | 一款开源的反向代理，内置了 Web 应用防火墙（WAF）、免费 SSL 证书及自动续期、请求限速、机器人防护等。 | 425 |
| sapic | [sapicd/sapic](https://github.com/sapicd/sapic) | 自托管服务 | Python | 458 | 否 | 一个开源图床，需要自己架设，支持将图片存储到本地、又拍云、七牛云、阿里云、腾讯云、GitHub、Gitee(码云)、S3等。 | 238 |
| Linkit | [blue-idea/linkit](https://github.com/blue-idea/linkit) | 自托管服务 | JavaScript | 442 | 否 | 浏览器书签的桌面管理器，基于 Go + Wails + SQLite 构建，支持本地语义向量检索、404 死链检测与知识图谱。 | 418 |
| 015 | [keven1024/015](https://github.com/keven1024/015) | 自托管服务 | Vue | 440 | 否 | 自托管的临时文件共享平台。 | 370 |
| My idlers | [cp6/my-idlers](https://github.com/cp6/my-idlers) | 自托管服务 | PHP | 401 | 否 | 一个自托管的 Web 应用，用来统一管理你的虚拟主机、共享主机和域名，参见介绍文章。 | 361 |
| StatLite | [PVRLabs/statlite](https://github.com/PVRLabs/statlite) | 自托管服务 | Go | 361 | 否 | 一个开源的 Spring Boot 应用的服务器仪表板，适合个人架设。 | 407 |
| kcal | [kcal-app/kcal](https://github.com/kcal-app/kcal) | 自托管服务 | PHP | 359 | 否 | 一个开源的 Web 应用，用户可以记录每天摄入的各种食品的热量，有很好的资料库，只可惜没有中文版。 | 166 |
| Hamsterbase Tasks | [hamsterbase/tasks](https://github.com/hamsterbase/tasks) | 自托管服务 | TypeScript | 351 | 否 | 开源的任务管理软件，支持 Web/手机/桌面各个平台，可以 Docker 部署。 | 367 |
| FeedCraft | [Colin-XKL/FeedCraft](https://github.com/Colin-XKL/FeedCraft) | 自托管服务 | Go | 315 | 否 | 开源的 Web 服务，生成处理后的 RSS 源，可用来提取全文、翻译、摘要、过滤等。 | 385 |
| mailez | [mailez-hq/mailez](https://github.com/mailez-hq/mailez) | 自托管服务 | Go | 307 | 否 | 一个 Go 语言的二进制文件，实现自托管邮件系统，网页收发邮件，支持 SMTP / IMAP / POP3 / ManageSieve 四个协议。 | 413 |
| Infinitum | [shawnxie94/infinitum](https://github.com/shawnxie94/infinitum) | 自托管服务 | TypeScript | 295 | 否 | 开源的 RSS 服务器，需要自己架设，支持正文补取、AI 分析、事件归组等功能，自带前端阅读器。 | 395 |
| Silo | [KwokKwok/Silo](https://github.com/KwokKwok/Silo) | 自托管服务 | JavaScript | 254 | 是 | 纯前端的多模型对话、文生图工具，可以在网页同时使用多个 AI 模型，进行比较，代码开源。 | 320 |
| shotsync | [Defiabell/shotsync](https://github.com/Defiabell/shotsync) | 自托管服务 | TypeScript | 221 | 否 | 部署在 Cloudflare 的免费图片/文字中转池，方便在不同设备之间分享内容。 | 409 |
| CR-Mentor | [Gijela/CR-Mentor](https://github.com/Gijela/CR-Mentor) | 自托管服务 | TypeScript | 218 | 否 | 一个开源应用，自己搭建 AI 服务，自动对 GitHub 的代码提交进行 code review。 | 324 |
| Fugu | [shafy/fugu](https://github.com/shafy/fugu) | 自托管服务 | Ruby | 214 | 否 | 一款开源的网站访问统计服务，需要自己在服务器上架设。 | 211 |
| history4feed | [muchdogesec/history4feed](https://github.com/muchdogesec/history4feed) | 自托管服务 | Python | 185 | 否 | 一个自动从 Feed 抓取全文的工具，需要自己搭建服务。它本身只提供 API，参见教程。 | 407 |
| Diarum | [songtianlun/diarum](https://github.com/songtianlun/diarum) | 自托管服务 | Go | 178 | 否 | 开源的网页端日记应用，带有 AI 功能，将日记存入向量数据库，方便搜索和总结。 | 384 |
| AI Shortlink | [flyfish-dev/shortlink](https://github.com/flyfish-dev/shortlink) | 自托管服务 | Go | 171 | 否 | 开源的轻量级短链与活码管理平台。 | 403 |
| GitForms | [Luigigreco/gitforms](https://github.com/Luigigreco/gitforms) | 自托管服务 | TypeScript | 165 | 否 | 这个开源应用可以把表单数据存到 GitHub issue。也就是说，你可以不要后端，通过它收集用户提交的表单数据。 | 396 |
| Subtitle Scout | [fancydirty/subtitle-scout](https://github.com/fancydirty/subtitle-scout) | 自托管服务 | TypeScript | 152 | 否 | 一个自托管的字幕应用，根据你的视频，自动搜五个字幕源，用 AI 找出最合适的字幕。 | 411 |
| TiyGate | [tiylabs/tiygate](https://github.com/tiylabs/tiygate) | 自托管服务 | Rust | 147 | 否 | 需要自己搭建的 AI 网关，可以在多个订阅套餐之间自动切换，提供统一的管理面板。 | 401 |
| Uptime Polaris | [XingLingQAQ/UptimePolaris](https://github.com/XingLingQAQ/UptimePolaris) | 自托管服务 | TypeScript | 145 | 否 | 开源的服务监控系统，检查网站是否在线，采集服务器指标，在状态变化时发送通知，可以部署在 Cloudflare Worker。 | 421 |
| DetectRadar | [harrisonwang/detect-radar](https://github.com/harrisonwang/detect-radar) | 自托管服务 | Go | 144 | 否 | 这个工具核对当前出口 IP 地址与浏览器的时区、语言和环境特征，同时检查 WebRTC、DNS 和 IPv6 泄露，用来确认 IP 地址与你的其他网络特征一致，在线试用。 | 405 |
| Faker Server | [Ray-D-Song/faker-server](https://github.com/Ray-D-Song/faker-server) | 自托管服务 | TypeScript | 134 | 否 | 一个基于 Faker.js 的 mock 服务器，用来模拟 API 的返回结果，自带一个前端的接口管理页面。 | 321 |
| Airtrove | [bonaysoft/airtrove](https://github.com/bonaysoft/airtrove) | 自托管服务 | TypeScript | 126 | 否 | 运行在 Cloudflare Workers 的媒体服务器，支持找片、下载、播放等各种功能，不需要自己架设 NAS。 | 425 |
| coneshare | [coneshare/coneshare](https://github.com/coneshare/coneshare) | 自托管服务 | Python | 124 | 否 | 一个自托管的文档分享工具，可以了解对方有没有打开、每一页停留了多久，还有动态水印防转发/防截图。 | 424 |
| httpsproxy2http | [novalagung/httpsproxy2http](https://github.com/novalagung/httpsproxy2http) | 自托管服务 | HTML | 120 | 否 | 一个开源的反向代理服务器，以 Docker 镜像形式发布，提供 HTTP 到 HTTPS 的反向代理服务，可以把不加密的 HTTP 网站代理成加密的 HTTPS 网站。 | 115 |
| pending-dns | [postalsys/pending-dns](https://github.com/postalsys/pending-dns) | 自托管服务 | JavaScript | 119 | 否 | 一个 Node.js 写的 DNS 服务器，可以通过 API 修改设置。 | 111 |
| Parcel | [hyphy-void/Parcel](https://github.com/hyphy-void/Parcel) | 自托管服务 | TypeScript | 108 | 否 | 基于 Cloudflare Worker 环境的临时文件分享应用，上传文件后生成加密的分享链接，到期自动清理。 | 416 |
| Domain Admin | [mouday/domain-admin](https://github.com/mouday/domain-admin) | 自托管服务 | Python | 106 | 否 | 开源的域名 SSL 证书监测平台，可以自己搭建，监控 SSL 证书，到期自动邮件提醒。 | 227、250 |
| 一息 | [Defiabell/yixi](https://github.com/Defiabell/yixi) | 自托管服务 | TypeScript | 105 | 否 | 一个部署在 Cloudwork Worker 的网页应用，利用 iOS 的“快捷指令”，在打开某个 App 前自动跳转到该页面，10秒后再决定是否打开该 App。 | 412 |
| Burrow | [ArkGravity/burrow](https://github.com/ArkGravity/burrow) | 自托管服务 | Go | 75 | 否 | 面向小团队和自托管的轻量 OIDC 单点登录服务，使用密码和验证器登录，通过 OpenID Connect 接入支持该协议的应用。 | 414 |
| UltraWeather | [Leftium/ultra-weather](https://github.com/Leftium/ultra-weather) | 自托管服务 | Svelte | 73 | 否 | 一个开源的 Web 应用，可以自己架设服务，查看全世界主要城市的天气，并且有 API。 | 154 |
| FontInAss | [Yuri-NagaSaki/FontInAss](https://github.com/Yuri-NagaSaki/FontInAss) | 自托管服务 | TypeScript | 72 | 否 | 开源的字幕字体子集化工具，将所需的字体字形嵌入字幕文件。 | 391 |
| skillsgist | [Qsnh/skillsgist](https://github.com/Qsnh/skillsgist) | 自托管服务 | TypeScript | 55 | 否 | 基于 Cloudflare Worker 的私有 Skill 仓库，下载 Skill 需要口令，使用小团队内部使用。 | 414 |
| openzaly | [akaxincom/openzaly](https://github.com/akaxincom/openzaly) | 自托管服务 | 未知 | 未知 | 否 | 私有的聊天服务器，即自己搭建类似 QQ 的聊天服务。（仓库不可访问） | 11 |
| inlets | [inlets/inlets](https://github.com/inlets/inlets) | 自托管服务 | 未知 | 未知 | 否 | 一个反向代理服务器，可以将内网的服务映射到公网。（仓库不可访问） | 95 |
| twtxt | [jointwt/twtxt](https://github.com/jointwt/twtxt) | 自托管服务 | 未知 | 未知 | 否 | 一个自己架设的微博客开源平台。（仓库不可访问） | 137 |
| Vmail.dev | [yesmore/vmail](https://github.com/yesmore/vmail) | 自托管服务 | 未知 | 未知 | 否 | 使用 Cloudflare email worker 实现的临时邮箱服务，可以自己部署。（仓库不可访问） | 294 |

## 移动端

| 名称 | GitHub | 工具类型 | 开发语言 | star 数 | 是否纯前端 | 简介 | 来源期号 |
| --- | --- | --- | --- | ---: | --- | --- | --- |
| REA | [morluto/rea](https://github.com/morluto/rea) | 移动端 | TypeScript | 510519 | 否 | 最近世界级的热点项目，GitHub 近20万颗星，使用 AI 进行逆向工程，根据原始应用的二进制文件，重新实现出一个 AI 重写的版本。 由于 AI 现在可以从二进制文件逆向... | 415 |
| scrcpy | [Genymobile/scrcpy](https://github.com/Genymobile/scrcpy) | 移动端 | C | 159125 | 否 | 一个跨平台的桌面应用，映射安卓手机的屏幕到电脑桌面，允许使用鼠标和键盘控制手机。 | 268 |
| code-server | [coder/code-server](https://github.com/coder/code-server) | 移动端 | TypeScript | 80139 | 否 | 一个 VS Code 远程服务的封装，可以安装在任意机器上面，然后就能在浏览器使用 VS Code。你还能使用 Blink 作为 iOS 客户端，在 iPhone/iPad... | 215、355 |
| Joplin | [laurent22/joplin](https://github.com/laurent22/joplin) | 移动端 | TypeScript | 57814 | 否 | 一个笔记和待办事项软件，支持桌面、手机和命令行，可以多端同步。 | 87 |
| material-design-icons | [google/material-design-icons](https://github.com/google/material-design-icons) | 移动端 | 未知 | 54578 | 否 | 谷歌的官方开源图标库，谷歌和安卓就采用这一套图标。Material Design 官方网站可以查看所有图标。 | 113 |
| Spotube | [team-spotube/spotube](https://github.com/team-spotube/spotube) | 移动端 | Kotlin | 51543 | 否 | 一个另类的 Spotify 跨平台客户端，从 Spotify 获取数据，然后播放来自其他音源（比如 YouTube）的音频，从而不必购买会员。（已迁移至 team-spotube/spotube） | 338 |
| Yazi | [sxyazi/yazi](https://github.com/sxyazi/yazi) | 移动端 | Rust | 44312 | 否 | 一款运行在终端里面的文件管理器，跨平台，支持图片预览，使用 Rust 语言开发，速度快。 | 286 |
| UTM | [utmapp/UTM](https://github.com/utmapp/UTM) | 移动端 | Swift | 37610 | 否 | macOS 的虚拟机应用，可以很轻松地在苹果电脑上运行 Windows 和 Linux，属于 qemu 的 UI 封装，另有 iOS 的虚拟机，在 iPhone 和 iPad... | 148 |
| QtScrcpy | [barry-ran/QtScrcpy](https://github.com/barry-ran/QtScrcpy) | 移动端 | C++ | 33419 | 否 | 电脑操作手机的工具，可以将手机投屏到电脑，然后用键盘和鼠标操作手机。 它是用 Qt 重新实现的 scrcpy。 | 385 |
| LibrePods | [librepods-org/librepods](https://github.com/librepods-org/librepods) | 移动端 | Kotlin | 31395 | 否 | 在非苹果设备上（比如安卓手机和 Linux），使用 AirPods 耳机的工具。（已迁移至 librepods-org/librepods） | 374 |
| Ente | [ente/ente](https://github.com/ente/ente) | 移动端 | Dart | 31331 | 否 | 一个云相册软件，Google Photos 和 iCloud Photos 的替代品，以前是闭源产品，最近刚刚开源。 它的主要特点是提供端对端加密。其他的云相册软件，还有 I...（已迁移至 ente/ente） | 292 |
| fyne | [fyne-io/fyne](https://github.com/fyne-io/fyne) | 移动端 | Go | 28930 | 否 | 跨平台的 Go 语言的图形界面库。 | 55 |
| Open-AutoGLM | [zai-org/Open-AutoGLM](https://github.com/zai-org/Open-AutoGLM) | 移动端 | Python | 26843 | 否 | 智源公司的开源安卓应用，使用自然语言，让 AI 操作手机，进行手机自动化，可以接入各种模型，无需电脑端。 | 380 |
| nnn | [jarun/nnn](https://github.com/jarun/nnn) | 移动端 | C | 22216 | 否 | Linux 系统的命令行文件管理器，号称是最快的文件管理器。 | 38 |
| Kivy | [kivy/kivy](https://github.com/kivy/kivy) | 移动端 | Python | 19031 | 否 | 一个 Python 的 UI 框架，可以打包成 Windows、Linux、macOS、 Android 和 iOS 应用，特别为多点触摸设备而设计。 | 126 |
| sherpa-onnx | [k2-fsa/sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) | 移动端 | C++ | 16884 | 否 | 开源的语音库，支持各种平台（包括手机和 PC），用来本地语音识别、语音合成、声音事件检测、语种检测等。 | 303 |
| Maestro | [mobile-dev-inc/Maestro](https://github.com/mobile-dev-inc/Maestro) | 移动端 | Kotlin | 16856 | 否 | 一个 Web 和 手机的 UI 测试工具，只要写好配置文件，就能自动运行测试。 | 340 |
| PakePlus | [Sjj1024/PakePlus](https://github.com/Sjj1024/PakePlus) | 移动端 | HTML | 16774 | 否 | 一款桌面应用，使用 Tauri2 将任意网站打包成桌面应用和手机应用。 | 347 |
| Valdi | [Snapchat/Valdi](https://github.com/Snapchat/Valdi) | 移动端 | C++ | 16395 | 否 | SnapChat 发布的 UI 框架，可以用类似 React 的语法编写组件，然后编译成 iOS、Android 和 macOS 的原生应用。 | 390 |
| Image Toolbox | [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | 移动端 | Kotlin | 16262 | 否 | 开源的安卓图像编辑 App，让你在手机上完成各种图像编辑。 | 402 |
| IP 工具箱 | [jason5ng32/MyIP](https://github.com/jason5ng32/MyIP) | 移动端 | JavaScript | 12637 | 否 | 一个开源的本地网站，集成了 IP 相关的各种查询。 | 281 |
| RTranslator | [niedev/RTranslator](https://github.com/niedev/RTranslator) | 移动端 | Java | 10856 | 否 | 一个开源的安卓 App，可以实现语音对话的实时离线翻译。 | 318 |
| devhub | [devhubapp/devhub](https://github.com/devhubapp/devhub) | 移动端 | TypeScript | 10174 | 否 | 将 GitHub 动态以 TweetDeck 形式展示的开源工具。 | 40 |
| Flutter 的豆瓣客户端 | [kaina404/FlutterDouban](https://github.com/kaina404/FlutterDouban) | 移动端 | Dart | 9086 | 否 | 一个 Flutter 的学习项目，完整还原豆瓣客户端。 | 58 |
| Anbox | [anbox/anbox](https://github.com/anbox/anbox) | 移动端 | C++ | 9005 | 否 | Anbox 是一个 Linux 系统运行安卓应用的容器，理论上可以把安卓应用安装在任何 Linux 系统，但是目前只支持 Ubuntu。（已归档） | 23 |
| SoloPi | [alipay/SoloPi](https://github.com/alipay/SoloPi) | 移动端 | Kotlin | 7158 | 否 | 支付宝推出的安卓应用自动化测试工具。公测版拥有录制回放、性能测试、一机多控三项主要功能，能为测试开发人员节省宝贵时间。 | 68 |
| flutter-desktop-embedding | [google/flutter-desktop-embedding](https://github.com/google/flutter-desktop-embedding) | 移动端 | C++ | 7020 | 否 | 谷歌官方推出的一个兼容库，将 Flutter 框架的 API 用于开发跨平台的桌面应用。文档说，只要把手机应用的源码改改，就能编译成桌面应用。如果可行的话，Flutter 就...（已归档） | 42 |
| ESP32 iPhone Agent | [onehumanbeing/esp32-iphone-agent](https://github.com/onehumanbeing/esp32-iphone-agent) | 移动端 | Swift | 6443 | 否 | 使用一块约 7 美元的 ESP32-S3 开发板，插入 iPhone 的 USB 接口，让 AI 模型操作手机，实现手机自动化，不需要 Mac、不需要开发者账号、不需要越狱。 | 415 |
| RustNet | [domcyrus/rustnet](https://github.com/domcyrus/rustnet) | 移动端 | Rust | 5958 | 否 | 监控网络流量的终端工具，会显示连接的详细信息，跨平台。 | 367、422 |
| AYA | [liriliri/aya](https://github.com/liriliri/aya) | 移动端 | TypeScript | 5634 | 否 | 开源的跨平台桌面应用，用来简化对安卓设备的操作控制，可以看作 ADB 的图形用户界面。 | 333 |
| Android-Touch-Helper | [zfdang/Android-Touch-Helper](https://github.com/zfdang/Android-Touch-Helper) | 移动端 | Java | 5353 | 否 | 开源的安卓手机的开屏广告自动跳过助手。 | 270 |
| booster | [didi/booster](https://github.com/didi/booster) | 移动端 | Kotlin | 5074 | 否 | 滴滴推出的针对移动应用的质量优化工具包。 | 59 |
| iDescriptor | [iDescriptor/iDescriptor](https://github.com/iDescriptor/iDescriptor) | 移动端 | Rust | 4865 | 否 | 一个跨平台的桌面应用，让电脑连接管理 iPhone。 | 375 |
| Mac.apk | [kksimp/Mac.apk](https://github.com/kksimp/Mac.apk) | 移动端 | Java | 4744 | 否 | 这个应用可以让 Mac 运行安卓软件，不是虚拟机，也不是模拟器，原理是模拟安卓的系统 API。 | 416 |
| Pebrel | [Kuddev/pebrel](https://github.com/Kuddev/pebrel) | 移动端 | Rust | 4169 | 否 | 一个跨平台的终端，适合 Windows 使用，以前的名字是 Nebula。 | 414 |
| uPic | [gee1k/uPic](https://github.com/gee1k/uPic) | 移动端 | Swift | 3767 | 否 | 一个简洁的 Mac 图床客户端，用来从桌面端上传图片到图床。 | 66 |
| 浏览器 ADB | [yume-chan/ya-webadb](https://github.com/yume-chan/ya-webadb) | 移动端 | TypeScript | 3334 | 否 | 在浏览器里面实现的 ADB（Android Debug Bridge），可以直接在 Chrome 浏览器中调试安卓设备。 | 216 |
| VueTube | [VueTubeApp/VueTube](https://github.com/VueTubeApp/VueTube) | 移动端 | Vue | 3150 | 否 | 网友自己开发的 Youtube 手机客户端，支持安卓和 iOS。（已归档） | 244 |
| LinkAndroid | [modstart-lib/linkandroid](https://github.com/modstart-lib/linkandroid) | 移动端 | TypeScript | 2897 | 否 | 开源的手机连接助手，方便连接 Android 和电脑。 | 343 |
| TrackerControl | [TrackerControl/tracker-control-android](https://github.com/TrackerControl/tracker-control-android) | 移动端 | Java | 2810 | 否 | 一个手机 App，用来监控手机软件对于用户行为的数据收集（即跟踪行为）。 | 268 |
| yj_nearbyglasses | [yjeanrenaud/yj_nearbyglasses](https://github.com/yjeanrenaud/yj_nearbyglasses) | 移动端 | Kotlin | 2675 | 否 | 开源的安卓应用，检查你的周围有没有智能眼镜。 | 387 |
| Status Trio | [lingyired/status-trio](https://github.com/lingyired/status-trio) | 移动端 | Swift | 2563 | 否 | 一款借鉴 iPhone Duo 设计的三合一 Mac 状态栏图标，集成 Wi‑Fi 、电池与音量。 | 413 |
| GPUPixel | [pixpark/gpupixel](https://github.com/pixpark/gpupixel) | 移动端 | C++ | 2556 | 否 | C++11 编写的图像和视频处理库，内置美颜滤镜，适合为直播提供美颜，目前支持 iOS、Mac、Android。 | 287 |
| Go Captcha | [wenlng/go-captcha](https://github.com/wenlng/go-captcha) | 移动端 | Go | 2521 | 否 | 一个 Go 库，用于生成用户验证测试，无需键盘手动输入，支持 PC 端及移动端，参见 Demo。 | 235 |
| NoSleep.js | [richtr/NoSleep.js](https://github.com/richtr/NoSleep.js) | 移动端 | JavaScript | 2381 | 否 | 这个 JS 库可以让手机不进入休眠状态，网页窗口始终亮屏，原理是在页面插入一段不可见的、一直在播放的视频，代价是增加 CPU 负载和耗电。 | 226 |
| cpufetch | [Dr-Noob/cpufetch](https://github.com/Dr-Noob/cpufetch) | 移动端 | C | 2171 | 否 | 一个开源的命令行程序，可以输出 CPU 的详细信息，支持桌面系统和安卓。 | 158 |
| ClipCascade | [Sathvik-Rao/ClipCascade](https://github.com/Sathvik-Rao/ClipCascade) | 移动端 | Python | 2018 | 否 | 一个同步剪贴板的工具，可以将一台电脑的剪贴板自动同步到另一台电脑，不过需要安装它的服务端和客户端（支持 Windows、Linux、安卓）。 | 393 |
| Squircle-CE | [massivemadness/Squircle-CE](https://github.com/massivemadness/Squircle-CE) | 移动端 | Kotlin | 1936 | 否 | 一个开源的安卓代码编辑器，在手机上开发代码。 | 274 |
| Sharing | [parvardegr/sharing](https://github.com/parvardegr/sharing) | 移动端 | JavaScript | 1847 | 否 | 一个命令行工具，生成一个二维码，可以把本机文件分享给局域网内的手机。 | 245 |
| VirtScreen | [kbumsik/VirtScreen](https://github.com/kbumsik/VirtScreen) | 移动端 | Python | 1845 | 否 | Linux 系统的虚拟桌面 App，可以起一个 VNC 服务，然后用 iPad 或其他设备的 VNC 客户端连接上去，就可以形成扩展桌面。 | 90 |
| 屏译 | [ciddwd/overlay-translator](https://github.com/ciddwd/overlay-translator) | 移动端 | Kotlin | 1646 | 否 | 开源安卓应用，实时屏幕翻译工具。 | 404 |
| RaTeX | [erweixin/RaTeX](https://github.com/erweixin/RaTeX) | 移动端 | Rust | 1633 | 否 | 纯 Rust 实现的 KaTeX 兼容的数学渲染引擎，原生解析、排版 LaTeX 数学公式，支持各种环境。 | 390 |
| Gander | [mokshablr/gander](https://github.com/mokshablr/gander) | 移动端 | JavaScript | 1545 | 否 | 开源的安卓应用，用来查看各种文件的内容，体积约 15MB，完全离线使用。 | 407 |
| Translator | [DavidVentura/offline-translator](https://github.com/DavidVentura/offline-translator) | 移动端 | Kotlin | 1496 | 否 | 开源的安卓应用，使用 Firefox 翻译模型提供本地翻译，支持图片翻译。（已迁移至 DavidVentura/offline-translator） | 368 |
| linjiashop | [microapp-store/linjiashop](https://github.com/microapp-store/linjiashop) | 移动端 | JavaScript | 1242 | 否 | 一个开源的 Web 商城项目，基于 Spring Boot 和 Vue.js，支持 Web 端和移动端。 | 88 |
| Shell360 | [nashaofu/shell360](https://github.com/nashaofu/shell360) | 移动端 | TypeScript | 1161 | 否 | 跨平台的 SSH 客户端 App，支持 Windows、Linux、MacOS、iOS 以及Android。（已迁移至 nashaofu/shell360） | 309 |
| Shell360 | [nashaofu/shell360](https://github.com/nashaofu/shell360) | 移动端 | TypeScript | 1161 | 否 | 开源的跨平台 SSH 客户端，支持 Windows、macOS、Linux、Android 和 iOS。 | 370 |
| OpenGLCamera2 | [githubhaohao/OpenGLCamera2](https://github.com/githubhaohao/OpenGLCamera2) | 移动端 | C++ | 1089 | 否 | 一个安卓相机 App 的源码，使用 OpenGL ES 3.0 实现 30 种相机滤镜。 | 126 |
| MotionEaseTune | [BHznJNs/MotionEaseTune](https://github.com/BHznJNs/MotionEaseTune) | 移动端 | Dart | 1067 | 否 | 一个安卓应用，通过播放 100Hz 声音来预防晕车，项目开源。 | 347 |
| Noice | [trynoice/android-app](https://github.com/trynoice/android-app) | 移动端 | Kotlin | 1048 | 否 | 一款开源的安卓 App，提供各种环境声，比如下雨打雷。（已迁移至 trynoice/android-app） | 168 |
| smooth-signature | [linjc/smooth-signature](https://github.com/linjc/smooth-signature) | 移动端 | TypeScript | 1021 | 否 | 带笔锋的手写签名 JS 库，支持 PC /移动端使用，另有小程序版。 | 182 |
| PicHoro | [Kuingsmile/PicHoro](https://github.com/Kuingsmile/PicHoro) | 移动端 | Dart | 1020 | 否 | 手机端的图床管理和文件上传下载工具，用于将手机照片和文件上传到各种云存储服务，基于 Flutter。 | 232 |
| 星河小程序 | [didi/dimina](https://github.com/didi/dimina) | 移动端 | JavaScript | 996 | 否 | 滴滴公司开源的跨平台开发框架，支持将小程序打包成为安卓、iOS、鸿蒙和 Web 四个平台的原生 App。 | 349 |
| Musicoco | [DuanJiaNing/Musicoco](https://github.com/DuanJiaNing/Musicoco) | 移动端 | Java | 988 | 否 | 一个 Android 音乐播放器，适合初学者借鉴学习。 | 41 |
| sky adb | [sky22333/skyadb](https://github.com/sky22333/skyadb) | 移动端 | Kotlin | 868 | 否 | 运行在安卓手机上的 ADB 管理工具，通过 WiFi ADB / Wireless Debugging 管理手机、平板、电视盒子。 | 399 |
| 鸿蒙 ArkTS VSCode 插件 | [ohosvscode/arkTS](https://github.com/ohosvscode/arkTS) | 移动端 | TypeScript | 867 | 否 | ArkTS 是华为鸿蒙系统的开发语言，属于 TypeScript 的超集，这是它的 VSCode 插件。（已迁移至 ohosvscode/arkTS） | 337 |
| 101Movies | [dexterchock/101movies](https://github.com/dexterchock/101movies) | 移动端 | TypeScript | 864 | 否 | 开源免费、无广告的在线影视站和 Web 播放器，支持电影、剧集和动漫。 | 422 |
| Transcribro | [soupslurpr/Transcribro](https://github.com/soupslurpr/Transcribro) | 移动端 | Kotlin | 774 | 否 | 安卓的语音输入法，底层使用 whisper 模型。 | 323 |
| openhongguo | [beilunyang/openhongguo](https://github.com/beilunyang/openhongguo) | 移动端 | Go | 738 | 否 | 红果短剧（Hongguo）的非官方匿名 SDK，提供 Go、Node.js、Android、iOS、React Native 和 Flutter 版本。 | 417 |
| Termio | [termio-sh/termio](https://github.com/termio-sh/termio) | 移动端 | Swift | 709 | 否 | mac 版的 AI 编程开发环境（ADE），有配套的 iPhone 版本。 | 410 |
| 词悦（Ciyue） | [mumu-lhl/Ciyue](https://github.com/mumu-lhl/Ciyue) | 移动端 | Dart | 695 | 否 | mdict 词典的安卓 App，使用 Flutter 开发，代码开源。 另有一个命令行的 mdict 词典。 | 320 |
| GoRead | [zhashut/goread](https://github.com/zhashut/goread) | 移动端 | TypeScript | 642 | 否 | 开源的电子书阅读器应用，支持桌面与移动端（Android/iOS）。 | 382 |
| Orange Cloud | [chen2he/orange-cloud](https://github.com/chen2he/orange-cloud) | 移动端 | Swift | 638 | 否 | 开源的 Cloudflare 的 iOS 客户端。 | 411 |
| InputShare | [InputShare/InputShare](https://github.com/InputShare/InputShare) | 移动端 | Python | 638 | 否 | 电脑连接安卓设备之后，这个工具可以把电脑的键鼠和剪贴板，共享给安卓设备，只支持 Windows。（已迁移至 InputShare/InputShare） | 325 |
| MBCompass | [CompassMB/MBCompass](https://github.com/CompassMB/MBCompass) | 移动端 | Kotlin | 623 | 否 | 开源的安卓指南针应用。 | 400 |
| Alock | [luoxuhai/Alock](https://github.com/luoxuhai/Alock) | 移动端 | TypeScript | 614 | 否 | 一个开源的 iOS 应用，彻底在 iPhone/iPad 上隐藏指定的 App。（已归档） | 247 |
| DNSecure | [kkebo/DNSecure](https://github.com/kkebo/DNSecure) | 移动端 | Swift | 602 | 否 | 一个苹果设备的开源应用，通过图形界面启用加密 DNS。 | 313 |
| Droidline | [KnifeLemon/Droidline](https://github.com/KnifeLemon/Droidline) | 移动端 | Go | 598 | 否 | 一个开源的安卓 App，手机安装后，扫码与电脑配对，电脑就可以编写脚本用来操作手机。手机端不用开 USB 调试，也不用 root。 | 415 |
| Internal App Store | [SimonMarquis/InternalAppStore](https://github.com/SimonMarquis/InternalAppStore) | 移动端 | Kotlin | 541 | 否 | 一个开源的安卓 App 商店，可以用来搭建自己的应用商店。（已归档） | 191 |
| Fluttify | [fluttify-project/amap_map_fluttify](https://github.com/fluttify-project/amap_map_fluttify) | 移动端 | Java | 536 | 否 | 一个 Flutter 框架的插件开发工具，解决了插件开发过程中的类型安全，编码繁琐等痛点，目前已有的典型案例有高德地图插件。（已归档） | 98 |
| MonsterMusic | [ZTFtrue/MonsterMusic](https://github.com/ZTFtrue/MonsterMusic) | 移动端 | Java | 535 | 否 | 一款开源的安卓音乐播放器。 | 299 |
| r3DPhoto | [EYHN/space-thumbnails](https://github.com/EYHN/space-thumbnails) | 移动端 | Rust | 515 | 否 | 一个免费的 iPhone 应用，将平面照片转为 3D 模型文件。 另有一个 Windows 文件管理器的插件 Space Thumbnails，提供 3D 模型文件的缩略图预览。 | 215 |
| PhysiClaw | [physiclaw/PhysiClaw](https://github.com/physiclaw/PhysiClaw) | 移动端 | Python | 487 | 否 | 一个开源的 AI 系统，需要自购硬件，可以像人一样操作 iPhone，用摄像头观察屏幕，机械臂操作手机。 | 406 |
| 会译 HuiYi | [LingyiChen-AI/huiyi](https://github.com/LingyiChen-AI/huiyi) | 移动端 | C# | 461 | 否 | Windows 和 Android 的本地 AI 会议助手，支持语音识别、声纹分人、实时翻译，可以按声音区分不同发言人。 | 422 |
| atv-core | [corvofeng/atv-core](https://github.com/corvofeng/atv-core) | 移动端 | Rust | 458 | 否 | 让 iPhone 控制中心自带的 Apple TV 遥控器，可以直接操控 Android TV 和 Mac。iPhone 无需安装额外 App，也不需要购买 Apple TV。 | 414 |
| Waytrace | [lxyeternal/PathTracker](https://github.com/lxyeternal/PathTracker) | 移动端 | Swift | 414 | 否 | 开源的 iOS 应用，不需要手动操作，在后台全天记录你当天的足迹动向。 | 420 |
| Shui | [rock-zhang/Shui](https://github.com/rock-zhang/Shui) | 移动端 | TypeScript | 380 | 否 | 开源的桌面软件，定时提醒喝水。 | 346 |
| 夜视仪 | [luoxuhai/NightVision](https://github.com/luoxuhai/NightVision) | 移动端 | TypeScript | 316 | 否 | iOS 免费应用，使用 iPhone 的激光镜头，在完全无光环境下扫描和检测距离，代码开源。（已归档） | 243 |
| Golang-iDevice | [electricbubble/gidevice](https://github.com/electricbubble/gidevice) | 移动端 | Go | 293 | 否 | 一个 Go 语言开发的工具，用来与 iOS 设备通信，可以作为库使用，也可以在命令行独立使用。 | 157 |
| Trending AI | [HarlonWang/TrendingAI](https://github.com/HarlonWang/TrendingAI) | 移动端 | Kotlin | 282 | 否 | 开源手机应用，AI 总结 GitHub Trending 项目。 | 386 |
| DebDroid | [NICUP14/DebDroid](https://github.com/NICUP14/DebDroid) | 移动端 | Kotlin | 282 | 否 | 在安卓手机上安装 Debian 系统，提供一个沙盒 Linux 环境。 | 369 |
| lemon-template-react | [sankeyangshu/lemon-mobile-react](https://github.com/sankeyangshu/lemon-mobile-react) | 移动端 | TypeScript | 255 | 否 | 一个基于 React 的移动端 web 应用模板。（已迁移至 sankeyangshu/lemon-mobile-react） | 335 |
| MIB | [QC2168/mib](https://github.com/QC2168/mib) | 移动端 | TypeScript | 227 | 否 | 一款开源的 Windows 桌面应用，将安卓手机备份到桌面电脑，支持增量备份。 | 257 |
| Summary Expressive | [kid1412621/SummaryExpressive](https://github.com/kid1412621/SummaryExpressive) | 移动端 | Kotlin | 220 | 否 | 一个开源的安卓应用，使用 AI 总结视频（YouTube、BiliBili）、文章、图像和文档。 | 369 |
| MiBand Pulse | [chiehmin/miband-pulse](https://github.com/chiehmin/miband-pulse) | 移动端 | TypeScript | 193 | 否 | 小米手环已经采集了夜间 HRV、静息心率、血氧、睡眠分期这些底层数据，但在官方 App 没有很好展示，这个开源安卓/iOS App 把这些数据展示出来。 | 424 |
| Lumma | [geosmart/lumma](https://github.com/geosmart/lumma) | 移动端 | Dart | 171 | 否 | 一个基于 Flutter 的手机应用，通过跟 AI 问答和聊天，自动生成日记。 | 358 |
| Prostgles UI | [prostgles/ui](https://github.com/prostgles/ui) | 移动端 | TypeScript | 168 | 否 | PostgreSQL 数据库的 Web 管理面板，并且做了移动端适配。 | 196 |
| WoodenFish | [jwenjian/wooden-fish](https://github.com/jwenjian/wooden-fish) | 移动端 | TypeScript | 102 | 否 | 一个敲木鱼的网页 App，移动端打开时，只有侦测到手机陀螺仪的角度变化，才算一次敲击动作，这时可以把手机想象成敲木鱼的棒子。 | 288 |
| 信语 OpenBoard | [openboard-chat/openboard](https://github.com/openboard-chat/openboard) | 移动端 | Kotlin | 100 | 否 | 自托管的即时通信软件，可以跑在 Cloudflare Workers，提供 Android / 鸿蒙 / Windows / Linux / Web 客户端。 | 424 |
| Melarka | [aaronsuns/melarka](https://github.com/aaronsuns/melarka) | 移动端 | Go | 95 | 否 | 一个本地的音乐流媒体服务器，可以播放本地和 YouTube 音乐，支持多账号，提供安卓和 iOS 客户端。 | 419 |
| Lightweight-SRT | [gfddmw/Lightweight-SRT](https://github.com/gfddmw/Lightweight-SRT) | 移动端 | Python | 80 | 否 | 纯离线使用的手语翻译安卓 App。 | 424 |
| 京墨文库 | [hefengbao/jingmo-for-HarmonyOS](https://github.com/hefengbao/jingmo-for-HarmonyOS) | 移动端 | TypeScript | 56 | 否 | 开源的鸿蒙应用，另有安卓版。 | 377 |
| crFiles | [libcr/crFiles](https://github.com/libcr/crFiles) | 移动端 | 未知 | 47 | 否 | 跨平台的桌面文件管理器，最大特色是内置 Android Quick Share 协议，方便跟 Android 设备交换文件。 | 420 |
| Android Trans Tool Plus | [huanfeng/AndroidTransToolPlus](https://github.com/huanfeng/AndroidTransToolPlus) | 移动端 | TypeScript | 39 | 是 | 一个开源的纯前端应用，通过 AI 翻译安卓资源文件，支持多语言同步、差异校验。 | 379 |

## 其他

| 名称 | GitHub | 工具类型 | 开发语言 | star 数 | 是否纯前端 | 简介 | 来源期号 |
| --- | --- | --- | --- | ---: | --- | --- | --- |
| puppeteer-firefox | [puppeteer/puppeteer](https://github.com/puppeteer/puppeteer) | 其他 | TypeScript | 95997 | 待确认 | Puppeteer 现在不仅封装 Chrome，还开始封装 Firefox 了，API 完全一样。以后，浏览器自动化可能只用它就可以了，其他库都要被干掉了。（已迁移至 puppeteer/puppeteer） | 39、70 |
| Crafting Apps | [storytold/photocraft](https://github.com/storytold/photocraft) | 其他 | Rust | 85941 | 待确认 | 有人让 AI 使用 Rust 语言重写了 Adobe 套件。Adobe 的7个主力产品，都有对应的重写版，而且全部开源。 其中的 PhotoCraft，界面跟 PhotoSh... | 414 |
| terminus | [Eugeny/tabby](https://github.com/Eugeny/tabby) | 其他 | TypeScript | 75972 | 待确认 | 一个多功能、跨平台的终端模拟器。（已迁移至 Eugeny/tabby） | 62 |
| openpilot | [commaai/openpilot](https://github.com/commaai/openpilot) | 其他 | Python | 66790 | 待确认 | 一个开源的辅助驾驶系统，可以自动车道居中和自适应巡航控制，已经支持85种车型。 | 144 |
| LocalStack | [localstack/localstack](https://github.com/localstack/localstack) | 其他 | Python | 65076 | 待确认 | 一个开源的亚马逊云服务模拟品，你可以在本机架设离线服务，测试你的云程序。（已归档） | 230 |
| TrendRadar | [sansan0/TrendRadar](https://github.com/sansan0/TrendRadar) | 其他 | TypeScript | 64781 | 待确认 | 开源的新闻热点助手，通过 GitHub Pages 抓取国内11个主流平台的热点新闻，可以指定主题。 | 359 |
| PocketBase | [pocketbase/pocketbase](https://github.com/pocketbase/pocketbase) | 其他 | Go | 61602 | 否 | 单文件的数据库软件，使用 Go 编写，把数据库（SQLite）、后台 UI、数据管理、用户管理等，都做在一个文件里面。（已归档） | 221、365 |
| nanochat | [karpathy/nanochat](https://github.com/karpathy/nanochat) | 其他 | Python | 61543 | 待确认 | 著名 AI 科学家安德烈·卡帕斯（Andrej Karpathy）本周推出的 AI 教学模型，演示 ChatGPT 的原理。你只需花费100美元租用 GPU 训练，就能自己训... | 369 |
| Docker-OSX | [sickcodes/Docker-OSX](https://github.com/sickcodes/Docker-OSX) | 其他 | Shell | 53044 | 否 | 一个包含 macOS 系统的 Docker 镜像，可以运行在 Linux 系统。也就是说，你能在 Linux 上运行 Mac 系统了。 | 111、258 |
| algorithm-visualizer | [algorithm-visualizer/algorithm-visualizer](https://github.com/algorithm-visualizer/algorithm-visualizer) | 其他 | JavaScript | 49849 | 待确认 | 一个直观的算法可视化工具，你可以自由选择自己想学习的算法，每个算法它都清晰描绘了其原理和运作过程。 | 46 |
| monaco-editor | [microsoft/monaco-editor](https://github.com/microsoft/monaco-editor) | 其他 | JavaScript | 47088 | 待确认 | 微软 VS Code 内置的代码编辑器的官方开源版本，可以在浏览器运行。 | 41 |
| Zen Browser | [zen-browser/desktop](https://github.com/zen-browser/desktop) | 其他 | C++ | 46597 | 待确认 | 新发布的一个开源浏览器，基于 Firefox，国外评价非常高，使用体验好，参见介绍文章。 | 349 |
| Prompt Optimizer | [linshenkx/prompt-optimizer](https://github.com/linshenkx/prompt-optimizer) | 其他 | TypeScript | 44104 | 待确认 | 开源的 AI 提示词优化工具。 | 342 |
| Lightpanda | [lightpanda-io/browser](https://github.com/lightpanda-io/browser) | 其他 | Zig | 43856 | 待确认 | 轻量级的无头浏览器，可以接入 Playwright / Puppeteer，占用资源和执行速度号称是 Chrome 的十分之一。 | 336、400 |
| halo | [halo-dev/halo](https://github.com/halo-dev/halo) | 其他 | Java | 40853 | 待确认 | 优秀的开源 Java 博客系统，国产软件，有良好的中文支持。 | 59 |
| drawDB | [drawdb-io/drawdb](https://github.com/drawdb-io/drawdb) | 其他 | JavaScript | 40534 | 否 | 开源的数据库结构图和 SQL 生成工具。 | 298 |
| ChatTTS | [2noise/ChatTTS](https://github.com/2noise/ChatTTS) | 其他 | Python | 40223 | 待确认 | 专门为对话场景设计的文本转语音模型，支持英语和中文两种语音。 | 302 |
| Bark | [suno-ai/bark](https://github.com/suno-ai/bark) | 其他 | Jupyter Notebook | 39420 | 待确认 | 一个语音生成引擎，效果不错，可以在朗读的同时，发出大笑、叹息和哭泣，还可以生成音乐。 | 259 |
| Lapce | [lapce/lapce](https://github.com/lapce/lapce) | 其他 | Rust | 39280 | 待确认 | 一个 Rust 语言写的轻量级代码编辑器，速度极快，功能上模仿了 VS Code，支持 Windows 和 macOS。 | 191 |
| Frigate | [blakeblackshear/frigate](https://github.com/blakeblackshear/frigate) | 其他 | Python | 38922 | 待确认 | 开源的摄像头固件，具有实时目标物体侦测。 | 288 |
| GFPGAN | [TencentARC/GFPGAN](https://github.com/TencentARC/GFPGAN) | 其他 | Python | 37735 | 待确认 | 腾讯开源的旧照片 AI 修复，查看 Demo。 | 268 |
| Argus | [Ray-lea/Argus](https://github.com/Ray-lea/Argus) | 其他 | Rust | 37007 | 待确认 | Rust 语言编写的 Windows 任务管理器，目标是轻量和快响应，所有能力整合进一个窗口。 | 422 |
| Zellij | [zellij-org/zellij](https://github.com/zellij-org/zellij) | 其他 | Rust | 36847 | 待确认 | 一个终端复用器，类似于 Tmux，使用 Rust 开发的，功能更强大。 | 158 |
| MockingBird | [babysor/UniversalThroat](https://github.com/babysor/UniversalThroat) | 其他 | Rust | 36837 | 待确认 | 一个基于机器学习的中文语音克隆库，只要5秒的原始讲话录音，就能克隆该声音，让它说出任意给定文本。（已迁移至 babysor/UniversalThroat） | 193 |
| Slate | [slatedocs/slate](https://github.com/slatedocs/slate) | 其他 | 未知 | 35951 | 待确认 | API 文档的静态站点生成器。（已归档） | 86 |
| BetterDisplay | [waydabber/BetterDisplay](https://github.com/waydabber/BetterDisplay) | 其他 | 未知 | 35107 | 待确认 | 一个开源的 macOS 应用，可以精细调节苹果电脑的各种显示参数。 | 242 |
| VSCodium | [VSCodium/vscodium](https://github.com/VSCodium/vscodium) | 其他 | Shell | 34616 | 待确认 | VS Code 代码编辑器的重新打包，去掉了所有微软相关的东西（品牌、用户追踪、非开源的代码）等，以实现一个纯的自由软件。 | 112 |
| swc | [swc-project/swc](https://github.com/swc-project/swc) | 其他 | Rust | 34235 | 待确认 | 终于有人觉得 Babel 太慢，用 Rust 语言重写了一遍，速度提高了十几倍，一分钟的编译可以缩短为5秒。下一步该是重写 Webpack 吧。 | 42、48 |
| Hasura GraphQL 引擎 | [hasura/graphql-engine](https://github.com/hasura/graphql-engine) | 其他 | TypeScript | 32128 | 否 | 一个高性能的 GraphQL 服务器，提供 Postgres上开箱即用的实时GraphQL API。 | 120 |
| Dragonfly | [dragonflydb/dragonfly](https://github.com/dragonflydb/dragonfly) | 其他 | C++ | 32097 | 否 | Redis 和 Memcached 的替代品，内存里面的键值对数据库，号称性能更快。 | 224 |
| Better Auth | [better-auth/better-auth](https://github.com/better-auth/better-auth) | 其他 | TypeScript | 31220 | 待确认 | 一个 TypeScript 的用户身份认证库，功能全面，密码登录、双因素认证、外部身份提供商等都支持。 | 346 |
| css-protips | [AllThingsSmitty/css-protips](https://github.com/AllThingsSmitty/css-protips) | 其他 | 未知 | 30309 | 待确认 | 一个收集 CSS 使用技巧的库。 | 4 |
| EasyOCR | [JaidedAI/EasyOCR](https://github.com/JaidedAI/EasyOCR) | 其他 | Python | 30247 | 待确认 | 一个开源的 OCR 软件，支持识别40种语言，包括中日韩文字。 | 116 |
| hutool | [chinabugotech/hutool](https://github.com/chinabugotech/hutool) | 其他 | Java | 30199 | 待确认 | 一个小而全的 Java 工具类库，通过静态方法封装，并提供详细完整的中文文档和注释，使Java拥有函数式语言般的优雅。（已迁移至 chinabugotech/hutool） | 136 |
| GoodbyeDPI | [ValdikSS/GoodbyeDPI](https://github.com/ValdikSS/GoodbyeDPI) | 其他 | C | 28941 | 待确认 | 这个工具是俄罗斯程序员写的，旨在绕过该国的“深度包检测”（DPI），只适用于 Windows。 | 266 |
| Void | [voideditor/void](https://github.com/voideditor/void) | 其他 | JavaScript | 28675 | 待确认 | 开源的 AI 代码编辑器，Cursor 的替代品，基于 VS Code。 | 348 |
| NvChad | [NvChad/NvChad](https://github.com/NvChad/NvChad) | 其他 | Lua | 28592 | 待确认 | 一个 NeoVim 编辑器的插件集合，将其变成一个完备的 IDE 开发环境。你也可以用它来了解 NeoVim 编辑器需要安装什么插件。 | 175 |
| PostgREST | [PostgREST/postgrest](https://github.com/PostgREST/postgrest) | 其他 | Haskell | 27804 | 否 | PostgreSQL 数据库的一个扩展，为任意数据库添加 RESTful API 接口。 | 85 |
| Arke | [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | 其他 | Rust | 26830 | 待确认 | 开源的 Windows 资源管理器替代品，特色是读取、排序、缩略图、搜索都不在界面线程上，因此打开巨大文件夹或网络共享断线，都不会卡住窗口。 | 420 |
| cool-retro-term | [Swordfish90/cool-retro-term](https://github.com/Swordfish90/cool-retro-term) | 其他 | QML | 26642 | 待确认 | 一个复古的终端窗口模拟器，可以模拟以前阴极管显示器的效果，支持 macOS 和 Linux。 | 212 |
| squoosh | [GoogleChromeLabs/squoosh](https://github.com/GoogleChromeLabs/squoosh) | 其他 | TypeScript | 26330 | 待确认 | 谷歌开源的图像压缩服务。 | 51 |
| Feature Icons | [feathericons/feather](https://github.com/feathericons/feather) | 其他 | JavaScript | 26044 | 待确认 | 一个开源图标库，提供一些 24x24 的常用图标。 | 6 |
| Google AI Edge Gallery | [google-ai-edge/gallery](https://github.com/google-ai-edge/gallery) | 其他 | Kotlin | 25890 | 待确认 | 谷歌新发布的安卓 App，允许用户在手机运行 Hugging Face 上面的开源 AI 模型，即它可以让手机运行本地 AI 模型。 | 351 |
| coc.nvim | [neoclide/coc.nvim](https://github.com/neoclide/coc.nvim) | 其他 | TypeScript | 25126 | 待确认 | Vim 的一个插件，提供类似的 VSCode 的自动补全功能（intellisense）。 | 56 |
| DataEase | [dataease/dataease](https://github.com/dataease/dataease) | 其他 | Java | 24814 | 待确认 | 一个开源的数据可视化分析工具，支持丰富的数据源连接，能够通过拖拉拽方式，快速制作图表和仪表盘。 | 170 |
| MagicMirror² | [MagicMirrorOrg/MagicMirror](https://github.com/MagicMirrorOrg/MagicMirror) | 其他 | JavaScript | 24318 | 待确认 | 一个显示各种信息的面板应用，可以用于信息屏或者智能镜子。 | 373 |
| AeroSpace | [nikitabobko/AeroSpace](https://github.com/nikitabobko/AeroSpace) | 其他 | Swift | 24207 | 待确认 | macOS 系统的平铺式窗口管理器，类似于 Linux 平台的 i3。 | 317 |
| Vanna | [vanna-ai/vanna](https://github.com/vanna-ai/vanna) | 其他 | Python | 23766 | 否 | 一个开源的数据库分析 AI，用自然语言向数据库询问，它会自己生成 SQL，并给出运行结果。（已归档） | 345 |
| Skyvern | [Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern) | 其他 | Python | 23755 | 待确认 | 一个开源项目，将 AI 模型与计算机视觉结合起来，用自然语言完成浏览器自动化。 | 323 |
| cloc | [AlDanial/cloc](https://github.com/AlDanial/cloc) | 其他 | Perl | 23738 | 待确认 | 统计代码行数的工具，可以用于压缩文件（如zip tar等），包括空行和特殊字符的处理与统计，生成多种格式的结果。安装简单且轻量，对于阅读源码，分析项目代码的场景非常实用。 | 38 |
| chinese-programmer-wrong-pronunciation | [shimohq/chinese-programmer-wrong-pronunciation](https://github.com/shimohq/chinese-programmer-wrong-pronunciation) | 其他 | JavaScript | 23381 | 待确认 | 中国程序员容易发音错误的单词。 | 42 |
| Magic Wormhole | [magic-wormhole/magic-wormhole](https://github.com/magic-wormhole/magic-wormhole) | 其他 | Python | 23178 | 待确认 | 一个文件传输协议，可以在任意两台计算机（不必在同一局域网）之间传输文件。上传方会获得一个密码，下载方只要输入密码就能获取文件。 它有很多第三方客户端（包括手机 App），比如... | 295 |
| dev.to | [forem/forem](https://github.com/forem/forem) | 其他 | Ruby | 22862 | 待确认 | dev.to 是一个互联网开发者社区，最近开源了自身的代码，使用 Ruby 语言。你可以用它搭建自己的社区。（已迁移至 forem/forem） | 20 |
| JavaScript Cookie | [js-cookie/js-cookie](https://github.com/js-cookie/js-cookie) | 其他 | JavaScript | 22550 | 待确认 | 一个浏览器 Cookie 操作库，简单易用，非常轻量级，压缩后体积不到 1KB。GitHub 有18000颗星。 | 171 |
| Anime4K | [bloc97/Anime4K](https://github.com/bloc97/Anime4K) | 其他 | Jupyter Notebook | 21926 | 待确认 | 实时提升卡通动画的分辨率，使其成为高清动画的工具。 | 74 |
| OpenSpeedy | [game1024/OpenSpeedy](https://github.com/game1024/OpenSpeedy) | 其他 | TypeScript | 21752 | 待确认 | 开源的游戏变速工具，通过调整 Windows 系统时间函数来实现游戏速度变化。 | 349 |
| sonic | [valeriansaliou/sonic](https://github.com/valeriansaliou/sonic) | 其他 | Rust | 21417 | 否 | 一个 Rust 语言写的搜索服务器，可以用作 Elasticsearch 的替代品。 | 60 |
| excelize | [qax-os/excelize](https://github.com/qax-os/excelize) | 其他 | Go | 21193 | 待确认 | 一个读写微软 Excel 文件的 Go 语言库。（已迁移至 qax-os/excelize） | 59 |
| winlator | [brunodev85/winlator](https://github.com/brunodev85/winlator) | 其他 | C | 20717 | 待确认 | 一个安卓 App，让安卓手机可以运行 Windows 应用程序。 | 289 |
| SpaceVim | [wsdjeg/SpaceVim](https://github.com/wsdjeg/SpaceVim) | 其他 | Vim Script | 20134 | 待确认 | 一个配置好的 Vim 开发环境，用作编程 IDE。（已归档；已迁移至 wsdjeg/SpaceVim） | 44 |
| Catppuccin | [catppuccin/catppuccin](https://github.com/catppuccin/catppuccin) | 其他 | TypeScript | 20056 | 待确认 | 一套配色主题，特点是色彩柔和缤纷，不太亮不太暗，对于各种主要的应用软件都进行了适配。 | 245 |
| xtool | [xtool-org/xtool](https://github.com/xtool-org/xtool) | 其他 | Swift | 19676 | 否 | Xcode 的替代品，在 Linux/Win/macOS 开发 iOS 应用。 | 349 |
| ruffle | [ruffle-rs/ruffle](https://github.com/ruffle-rs/ruffle) | 其他 | Rust | 19240 | 待确认 | 一个 Rust 语言写的 Flash 动画播放器。Adobe 公司不维护 Flash 以后，可以考虑用它来播放。 | 113 |
| screenity | [alyssaxuu/screenity](https://github.com/alyssaxuu/screenity) | 其他 | JavaScript | 19125 | 待确认 | 功能强大的 Chrome 浏览器录屏插件。 | 137 |
| ReactOS | [reactos/reactos](https://github.com/reactos/reactos) | 其他 | C | 18717 | 待确认 | ReactOS 是一个开源的操作系统，目标是兼容 Windows，能够运行 Windows 的应用程序和驱动程序。它只能安装在 FAT16 或者 FAT32 的硬盘分区上面。 | 2 |
| Semgrep | [semgrep/semgrep](https://github.com/semgrep/semgrep) | 其他 | C | 18498 | 待确认 | 一个支持多种语言（Java、JS、Py、Ruby、TS...）的代码静态分析工具，可以自定义扫描规则。（已迁移至 semgrep/semgrep） | 145、158 |
| DeOldify | [jantic/DeOldify](https://github.com/jantic/DeOldify) | 其他 | Python | 18433 | 待确认 | 老照片着色的机器学习库。（已归档） | 33、229 |
| AssemblyScript | [AssemblyScript/assemblyscript](https://github.com/AssemblyScript/assemblyscript) | 其他 | WebAssembly | 18057 | 待确认 | 一个将 TypeScript 编译成 WebAssembly 的工具。 | 49 |
| 小红书 MCP | [xpzouying/xiaohongshu-mcp](https://github.com/xpzouying/xiaohongshu-mcp) | 其他 | Go | 17933 | 否 | 网友写的 MCP 服务器，可以通过 AI 在小红书发帖、获取推荐列表、搜索内容。 | 365 |
| Zinc | [zincsearch/zincsearch](https://github.com/zincsearch/zincsearch) | 其他 | Go | 17910 | 待确认 | 一个轻量级的全文搜索引擎，目标是充当 Elasticsearch 的替代品。只有一个二进制文件，自带 Web 管理界面。（已归档；已迁移至 zincsearch/zincsearch） | 192 |
| leon | [leon-ai/leon](https://github.com/leon-ai/leon) | 其他 | TypeScript | 17797 | 待确认 | 一个开源的个人助理，类似 Siri，可以与你英语对话。 | 54 |
| Horizon | [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | 其他 | Python | 17660 | 待确认 | 一个 Python 项目，从自定义的多个信息源收集新闻，进行筛选和摘要，生成一份日报。 | 386 |
| foam | [foambubble/foam](https://github.com/foambubble/foam) | 其他 | TypeScript | 17553 | 待确认 | VS Code 的一个插件，使得 VS Code 可以用于个人的笔记和知识管理，支持 Wiki 语法和可视化图形。 | 114 |
| react-native-windows | [microsoft/react-native-windows](https://github.com/microsoft/react-native-windows) | 其他 | C++ | 17398 | 待确认 | 微软推出的 React Native 渲染器，允许用 RN 编译成 Windows 10、Windows 10 mobile、Xbox one 应用。 | 11 |
| wtf | [wtfutil/wtf](https://github.com/wtfutil/wtf) | 其他 | Go | 17177 | 待确认 | 在终端窗口显示控制台面版。（已迁移至 wtfutil/wtf） | 10 |
| goproxy | [snail007/goproxy](https://github.com/snail007/goproxy) | 其他 | Go | 17166 | 否 | Go 语言实现的高性能 http、https、websocket、tcp、udp、socks5 代理服务器。 | 4 |
| KubeSphere | [kubesphere/kubesphere](https://github.com/kubesphere/kubesphere) | 其他 | Go | 17110 | 待确认 | 一个开源的容器管理平台，构建在 Kubernetes 之上，帮助企业管理容器环境。 | 88、168 |
| Tantivy | [quickwit-oss/tantivy](https://github.com/quickwit-oss/tantivy) | 其他 | Rust | 16639 | 待确认 | Rust 语言写的全文搜索引擎库，可以替代 Apache Lucene，参见介绍文章。 | 392 |
| BillionMail | [Billionmail/BillionMail](https://github.com/Billionmail/BillionMail) | 其他 | Go | 16575 | 待确认 | 开源的电子邮件营销平台，帮助企业和个人管理电子邮件营销活动，可以发送新闻通讯、促销邮件、消息。（已迁移至 Billionmail/BillionMail） | 350 |
| avatarify | [alievk/avatarify-python](https://github.com/alievk/avatarify-python) | 其他 | Python | 16496 | 待确认 | 一个开源软件，只需要提供一张头像照片，就可以生成人物开口讲话的视频。（已迁移至 alievk/avatarify-python） | 104 |
| Omnivore | [omnivore-app/omnivore](https://github.com/omnivore-app/omnivore) | 其他 | TypeScript | 16463 | 待确认 | 一个开源的“稍后阅读”（read-it-later）解决方案，可以收藏网址、RSS 和邮件列表的文章，提供 Web 和手机客户端。 | 291、318 |
| Flarum | [flarum/flarum](https://github.com/flarum/flarum) | 其他 | PHP | 16456 | 待确认 | 一个简单、快速的 PHP 论坛程序，GitHub 有1万多星。 | 217 |
| Quarkdown | [iamgio/quarkdown](https://github.com/iamgio/quarkdown) | 其他 | Kotlin | 16452 | 待确认 | 一个使用 Markdown 语法的排版系统。 | 351 |
| lsd | [lsd-rs/lsd](https://github.com/lsd-rs/lsd) | 其他 | Rust | 16419 | 待确认 | 文件列表命令 `ls` 的替代品。（已迁移至 lsd-rs/lsd） | 62 |
| RSCode | [rokartur/rscode](https://github.com/rokartur/rscode) | 其他 | Rust | 16073 | 待确认 | 使用 Rust 语言重写的 VS Code，据说一致性超过95%。 | 424 |
| Infer | [meta/infer](https://github.com/meta/infer) | 其他 | OCaml | 15801 | 待确认 | Facebook 推出的一个静态代码分析工具，可以分析 Java、C++、Objective-C、C 代码里面的错误。（已迁移至 meta/infer） | 128 |
| SuperTinyIcons | [edent/SuperTinyIcons](https://github.com/edent/SuperTinyIcons) | 其他 | Python | 15451 | 待确认 | 一个 SVG 图标库，提供100多个常用的 Logo 图标。 | 70 |
| Nuitka | [Nuitka/Nuitka](https://github.com/Nuitka/Nuitka) | 其他 | Python | 15299 | 待确认 | 一个用 Python 语言写的 Python 编译器，可以取代 CPython。 | 166 |
| Trellis | [mindfold-ai/Trellis](https://github.com/mindfold-ai/Trellis) | 其他 | TypeScript | 15229 | 待确认 | Claude Code（兼容 Cursor/Opencode）的一个辅助工具，可以注入上下文、开启并行任务等。 | 384 |
| EmDash | [emdash-cms/emdash](https://github.com/emdash-cms/emdash) | 其他 | TypeScript | 14988 | 待确认 | AI 生成的 WordPress 复刻，基于 TypeScript 语言，支持插件，据说功能基本一样，参见介绍文章。 | 391 |
| Palmier Pro | [palmier-io/palmier-pro](https://github.com/palmier-io/palmier-pro) | 其他 | Swift | 14890 | 待确认 | 开源的 AI 视频编辑器，基于提示词进行视频编辑。 | 407 |
| JuiceFS | [juicedata/juicefs](https://github.com/juicedata/juicefs) | 其他 | Go | 14870 | 待确认 | 一个面向云原生设计的文件系统，可以挂载各种云存储，当作本地磁盘使用。 | 222 |
| jimp | [jimp-dev/jimp](https://github.com/jimp-dev/jimp) | 其他 | TypeScript | 14729 | 待确认 | 一个 Node.js 的图像处理库，为图像加特效。（已迁移至 jimp-dev/jimp） | 55 |
| ProxyPin | [wanghongenpin/proxypin](https://github.com/wanghongenpin/proxypin) | 其他 | Dart | 14727 | 待确认 | 全平台的开源抓包软件，拦截和重写 HTTP(S) 流量。 | 385 |
| lemmy | [LemmyNet/lemmy](https://github.com/LemmyNet/lemmy) | 其他 | Rust | 14725 | 待确认 | 一个开源的论坛聚合服务，只要是支持 Fediverse 协议的论坛，都可以用它订阅。然后就可以在一个页面上，同时浏览多个论坛并发帖。 | 201 |
| Dexie.js | [dexie/Dexie.js](https://github.com/dexie/Dexie.js) | 其他 | TypeScript | 14722 | 否 | 浏览器原生数据库 IndexedDB 的包装库，提供易于操作的 API。 | 273 |
| craiyon | [borisdayma/dalle-mini](https://github.com/borisdayma/dalle-mini) | 其他 | Python | 14706 | 待确认 | 开源 AI 绘图引擎 DALL·E mini 改名后的样子，根据文本生成图像，免费使用。特点是速度比较快（不超过2分钟），效果也不错。 | 228 |
| Textmate | [textmate/textmate](https://github.com/textmate/textmate) | 其他 | Objective-C++ | 14597 | 待确认 | 一个好用的文本编辑器，最近推出了2.0版。 | 79 |
| x-spreadsheet | [myliang/x-spreadsheet](https://github.com/myliang/x-spreadsheet) | 其他 | JavaScript | 14564 | 待确认 | 一个基于 Canvas 的 JS 电子表格库。 | 46 |
| AstroNvim | [AstroNvim/AstroNvim](https://github.com/AstroNvim/AstroNvim) | 其他 | Lua | 14507 | 待确认 | neovim 编辑器的一个配置，直接帮你定制好了。 | 316 |
| Workflow | [sogou/workflow](https://github.com/sogou/workflow) | 其他 | C++ | 14447 | 否 | 搜狗的 C++ 服务器引擎，支持各种后端协议，可以在它的基础上进行 C++ 开发，定制自己的高性能服务器。 | 153、210 |
| Hyprnote | [fastrepl/anarlog](https://github.com/fastrepl/anarlog) | 其他 | Rust | 14412 | 待确认 | 本地的 AI 会议助手，监听线上会议，自动生成会议笔记和总结。（已迁移至 fastrepl/anarlog） | 360 |
| Kratos | [ory/kratos](https://github.com/ory/kratos) | 其他 | Go | 14063 | 否 | 开源的身份认证服务器，支持多种认证方式，可以替代 Auth0 和 Okta。 | 374 |
| Quartz | [jackyzha0/quartz](https://github.com/jackyzha0/quartz) | 其他 | TypeScript | 13779 | 待确认 | Markdown 文档的静态站点发布器，适合用作收费服务 Obsidian Publish 的替代品。 | 352 |
| MeterSphere | [metersphere/metersphere](https://github.com/metersphere/metersphere) | 其他 | Java | 13697 | 待确认 | 一个开源的测试平台，适合多人团队管理测试用例，完成接口测试及性能测试。 | 187 |
| simple-mind-map | [wanglin2/mind-map](https://github.com/wanglin2/mind-map) | 其他 | JavaScript | 13332 | 待确认 | 一个开源的 Web 思维导图，试用 Demo。 | 295 |
| send | [mozilla/send](https://github.com/mozilla/send) | 其他 | FreeMarker | 13221 | 待确认 | Mozilla 的文件上传服务 send.firefox.com 的源码，基于 Nodejs。（已归档） | 47 |
| GlazeWM | [glzr-io/glazewm](https://github.com/glzr-io/glazewm) | 其他 | Rust | 13180 | 待确认 | 一个专门用于 Windows 的平铺式窗口管理器，类似于 i3，自动实现新窗口的平铺。 | 318 |
| NoteGen | [codexu/note-gen](https://github.com/codexu/note-gen) | 其他 | TypeScript | 13167 | 待确认 | 跨平台的 Markdown 笔记软件，支持接入 AI 模型。 | 346 |
| sftpgo | [drakkan/sftpgo](https://github.com/drakkan/sftpgo) | 其他 | Go | 12993 | 否 | 一个 Go 写的 sftp 服务器，可以架设加密的 FTP 服务。 | 71 |
| DouYin Downloader | [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | 其他 | Python | 12944 | 待确认 | 开源的 Python 脚本，用来下载抖音短视频。 | 341、402 |
| CycleGAN | [junyanz/CycleGAN](https://github.com/junyanz/CycleGAN) | 其他 | Lua | 12872 | 待确认 | 图像处理软件，可以把马变成斑马、苹果变成橙子。 | 35 |
| Disc Image Studio | [JiaFeiMiao-K-Cat/DiscImageStudio](https://github.com/JiaFeiMiao-K-Cat/DiscImageStudio) | 其他 | C# | 12306 | 待确认 | 这个工具可以将指定的图片刻录到光碟上，使得图案在光碟表面上肉眼可见。 | 418 |
| Shap-E | [openai/shap-e](https://github.com/openai/shap-e) | 其他 | Python | 12304 | 待确认 | 一个生成式 AI 模型，从文本生成 3D 动画图片。 | 295 |
| Chokidar | [paulmillr/chokidar](https://github.com/paulmillr/chokidar) | 其他 | TypeScript | 12287 | 待确认 | 一个 Node.js 模块，用来监听文件系统的各种事件（新增、删除、编辑等），比原生的 fs.watch / fs.watchFile 功能强。 | 390 |
| Grist | [gristlabs/grist-core](https://github.com/gristlabs/grist-core) | 其他 | TypeScript | 12250 | 待确认 | 一个开源的电子表格程序，特点是可以使用 Python 语法写的表格公式。 | 200 |
| Cloudflare OS | [cloudflare/cloudflare-os](https://github.com/cloudflare/cloudflare-os) | 其他 | TypeScript | 12213 | 待确认 | Cloudflare 本周开源了一个内部的 AI 工具，虽然名字里面有 OS，但其实是在浏览器里使用。 它是一个企业内部的 AI 门户，用来向员工提供统一的 AI 服务，包括... | 408 |
| Mizu | [kubeshark/kubeshark](https://github.com/kubeshark/kubeshark) | 其他 | Go | 12182 | 待确认 | 查看 Kubernete 集群内部各个微服务 API 之间流量通信的软件。（已迁移至 kubeshark/kubeshark） | 209 |
| Garnet | [microsoft/garnet](https://github.com/microsoft/garnet) | 其他 | C# | 12141 | 否 | 上周，著名的缓存服务器 Redis 宣布更改许可证，未经许可不得基于它对外提供云服务。 此前两天，微软发布了一个兼容 Redis 的缓存服务器 Garnet，不知道两件事之间... | 295 |
| Manticore Search | [manticoresoftware/manticoresearch](https://github.com/manticoresoftware/manticoresearch) | 其他 | C++ | 12137 | 待确认 | 一个开源的全文搜索引擎，号称可以替代 Elasticsearch，支持中文。 | 244 |
| InstantID | [instantX-research/InstantID](https://github.com/instantX-research/InstantID) | 其他 | Python | 11987 | 待确认 | 只使用一张图片，就可以提取人脸，用于个性化图像合成，并支持各种不同的风格，试用 Demo。（已迁移至 instantX-research/InstantID） | 288 |
| chinese-xinhua | [pwxcoo/chinese-xinhua](https://github.com/pwxcoo/chinese-xinhua) | 其他 | Python | 11845 | 否 | 新华字典数据库和 API，收录 14032 条歇后语，16142 个汉字，264434 个词语，31648 个成语。 | 18 |
| 流畅阅读 | [FluentRead/FluentRead](https://github.com/FluentRead/FluentRead) | 其他 | TypeScript | 11719 | 待确认 | 一款浏览器翻译插件，支持人工智能引擎。（已迁移至 FluentRead/FluentRead） | 296、361 |
| Everything | [HeyPuter/everything](https://github.com/HeyPuter/everything) | 其他 | JavaScript | 11389 | 待确认 | 这个 Everything 项目致力于将全世界所有常用软件都用 AI 重写一遍，目前已经完成了几十种。 这些软件本身或许没什么亮点，但是这个项目的目标实在太惊人，难以想象如果... | 417 |
| Earthworm | [cuixueshe/earthworm](https://github.com/cuixueshe/earthworm) | 其他 | TypeScript | 11378 | 待确认 | 一个开源的 Web 程序，通过连词造句的方式，经过不断重复练习英语，线上体验。 | 293 |
| kutt | [thedevs-network/kutt](https://github.com/thedevs-network/kutt) | 其他 | JavaScript | 11255 | 待确认 | 开源的短链接生成器，基于 Node.js，允许自定义短链接、设置链接密码，还提供访问统计。 | 93 |
| krita-ai-diffusion | [Acly/krita-ai-diffusion](https://github.com/Acly/krita-ai-diffusion) | 其他 | Python | 11105 | 待确认 | 图像编辑器软件 Krita 的 AI 插件，类似 PhotoShop 的“图片 AI 扩充”，用 AI 绘制原图没有的部分，不过它是开源的。 | 301 |
| faceai | [vipstone/faceai](https://github.com/vipstone/faceai) | 其他 | Python | 11094 | 待确认 | 一款入门级的人脸、视频、文字检测以及识别的项目。 | 11 |
| ulid | [ulid/spec](https://github.com/ulid/spec) | 其他 | 未知 | 10861 | 待确认 | 一个独特 ID 的生成库，对 uuid 进行了多方面的改进。 | 195 |
| Zdog | [metafizzy/zdog](https://github.com/metafizzy/zdog) | 其他 | JavaScript | 10781 | 待确认 | 一个 JavaScript 的 3D 设计和动画制作库。 | 70 |
| RoomGPT | [Nutlope/roomGPT](https://github.com/Nutlope/roomGPT) | 其他 | TypeScript | 10736 | 待确认 | 一个开源软件，你上传一张房间照片，它使用 AI 重新设计你的房间。 | 282 |
| thumbor | [thumbor/thumbor](https://github.com/thumbor/thumbor) | 其他 | Python | 10539 | 否 | 有的图片 CDN 可以对图片进行实时处理，允许指定图片的大小和方向。thumbor 就是这样一种图片服务器。 | 16 |
| rector | [rectorphp/rector](https://github.com/rectorphp/rector) | 其他 | PHP | 10533 | 待确认 | 一个 PHP 代码的编译器，可以将 8.x 版本代码编译成 7.x 版本，类似于 JavaScript 语言的 Babel 工具，这里还有一篇介绍文章。 | 135 |
| Oceanbase | [oceanbase/oceanbase](https://github.com/oceanbase/oceanbase) | 其他 | C++ | 10492 | 否 | 蚂蚁集团研发的开源关系型数据库，MySQL 的替代品。 | 309 |
| winapps | [Fmstrat/winapps](https://github.com/Fmstrat/winapps) | 其他 | Shell | 10261 | 待确认 | 一个在 Ubuntu 里面运行 Windows 应用的虚拟机，特点是 Windows 应用就像 Linux 的原生应用一样，直接运行，而不会出现 Windows 的系统环境。 | 134 |
| Valetudo | [Hypfer/Valetudo](https://github.com/Hypfer/Valetudo) | 其他 | JavaScript | 10187 | 待确认 | 米家和石头扫地机器人的开源固件，提供一个 Web 界面进行操作。 | 145 |
| OpenCC | [BYVoid/OpenCC](https://github.com/BYVoid/OpenCC) | 其他 | C++ | 10183 | 待确认 | 中文繁体和简体互相转换的开源工具，C 语言开发的。 | 27 |
| GitHub Copilot | [microsoft/vscode-copilot-chat](https://github.com/microsoft/vscode-copilot-chat) | 其他 | TypeScript | 9923 | 待确认 | 微软开源了 VS Code 的 GitHub Copilot Chat 插件，用来跟 AI 对话。据说，GitHub Copilot 本体（主要完成代码补全和生成）很快也会开源。（已归档） | 355 |
| Fresh | [sinelaw/fresh](https://github.com/sinelaw/fresh) | 其他 | Rust | 9853 | 待确认 | 一个基于终端的文本编辑器。 | 376 |
| Xonsh | [xonsh/xonsh](https://github.com/xonsh/xonsh) | 其他 | Python | 9725 | 待确认 | 一个使用 Python 写的 Linux Shell，可以在 Bash 代码里面使用 Python 语法。 | 145 |
| BullMQ | [taskforcesh/bullmq](https://github.com/taskforcesh/bullmq) | 其他 | TypeScript | 9701 | 待确认 | Redis 的 JS 客户端，号称强大且快速。 | 300 |
| 抖音机器人 | [wangshub/Douyin-Bot](https://github.com/wangshub/Douyin-Bot) | 其他 | Python | 9656 | 待确认 | 作者用 Python + ADB 做的 Bot。它会自动打开 APP 对视频截图，然后请求腾讯的 人脸识别 API，当颜值大于门限值 `BEAUTY_THRESHOLD`时，... | 9 |
| WeWe RSS | [cooderl/wewe-rss](https://github.com/cooderl/wewe-rss) | 其他 | TypeScript | 9604 | 否 | 全文订阅微信公众号的一个本地服务，可以生成公众号的 RSS，基于微信读书。（已归档） | 291 |
| Lore | [EpicGames/lore](https://github.com/EpicGames/lore) | 其他 | Rust | 9550 | 待确认 | 游戏公司 EpicGames 开源的一个版本管理系统。跟 Git 相比，它的最大特点是为二进制文件提供版本管理。 它将大型的二进制文件拆分成一个个数据块，进行储存。每次提交，... | 401 |
| cim | [crossoverJie/cim](https://github.com/crossoverJie/cim) | 其他 | Java | 9492 | 待确认 | 一个自己实现的即时通讯系统，通过它提供的底层和组件，开发者可以定制自己的即时通讯系统 。 | 44 |
| ChatRWKV | [BlinkDL/ChatRWKV](https://github.com/BlinkDL/ChatRWKV) | 其他 | Python | 9469 | 待确认 | AI 聊天软件 ChatGPT 的一个开源替代品，家用电脑就能跑。 | 240 |
| bigbluebutton | [bigbluebutton/bigbluebutton](https://github.com/bigbluebutton/bigbluebutton) | 其他 | TypeScript | 9309 | 待确认 | 开源的远程教育软件，也可用作视频会议。 | 99 |
| TrackWeight | [KrishKrosh/TrackWeight](https://github.com/KrishKrosh/TrackWeight) | 其他 | Swift | 9230 | 待确认 | 把 MacBook 触摸板变成电子秤，使用时手指必须与触摸板保持接触。 | 358 |
| chatlog | [sjzar/chatlog](https://github.com/sjzar/chatlog) | 其他 | 未知 | 9168 | 待确认 | 用 AI 处理微信本地聊天记录的工具。 | 346 |
| lefthook | [evilmartians/lefthook](https://github.com/evilmartians/lefthook) | 其他 | Go | 9125 | 待确认 | Git 钩子管理器，可以用在各种项目之中。特点是功能强大，允许并行执行多个任务。（已迁移至 evilmartians/lefthook） | 72 |
| NETworkManager | [BornToBeRoot/NETworkManager](https://github.com/BornToBeRoot/NETworkManager) | 其他 | C# | 9102 | 待确认 | Windows 原生的网络管理器非常难用，这是一个第三方的网络管理器，在图形界面中，提供各种方便的网络管理、调试功能。 | 178 |
| kbd-audio | [ggerganov/kbd-audio](https://github.com/ggerganov/kbd-audio) | 其他 | C++ | 9090 | 待确认 | 这个库可以根据击打键盘的声音，分析用户的输入内容。 | 39 |
| Tinyauth | [tinyauthapp/tinyauth](https://github.com/tinyauthapp/tinyauth) | 其他 | Go | 8636 | 待确认 | 一个自架设的身份认证方案，支持密码、OAuth、TOTP 和 LDAP 等，要比同样免费的 Authelia 更简单易用。（已迁移至 tinyauthapp/tinyauth） | 360 |
| AutoCannon | [mcollina/autocannon](https://github.com/mcollina/autocannon) | 其他 | JavaScript | 8561 | 否 | 一个 Node.js 写的 Web 服务器负载性能测试工具。 | 81 |
| Unredacter | [BishopFox/unredacter](https://github.com/BishopFox/unredacter) | 其他 | TypeScript | 8432 | 待确认 | 这个工具可以还原马赛克图片的原始内容。 | 200 |
| isomorphic-git | [isomorphic-git/isomorphic-git](https://github.com/isomorphic-git/isomorphic-git) | 其他 | JavaScript | 8415 | 待确认 | Git 的 JavaScript 实现，这意味着你可以在 JS 里进行 Git 操作，比如从抓取/提交 commit，进行 diff 或 merge 等等。 | 6 |
| Fizzy | [basecamp/fizzy](https://github.com/basecamp/fizzy) | 其他 | Ruby | 8348 | 待确认 | 37Signals 公司开源了他们内部使用的看板应用。 | 376 |
| BackgroundRemover | [nadermx/backgroundremover](https://github.com/nadermx/backgroundremover) | 其他 | Python | 8236 | 待确认 | 一个开源软件，用来移除图像和视频的背景。 | 174、275 |
| Bootstrap 图标库 | [twbs/icons](https://github.com/twbs/icons) | 其他 | Astro | 8206 | 待确认 | Bootstrap 的图标库发布1.0正式版，包含1100多个图标，全部都是 SVG 格式，可以插入 img 标签。 | 123 |
| Copilot for obsidian | [logancyang/obsidian-copilot](https://github.com/logancyang/obsidian-copilot) | 其他 | TypeScript | 8155 | 待确认 | Obsidian 编辑器的一个开源插件，使其可以用上本地的 AI 助手，参见介绍文章。 | 295 |
| Models.dev | [anomalyco/models.dev](https://github.com/anomalyco/models.dev) | 其他 | TypeScript | 8095 | 否 | 一个开源数据库，收集所有 AI 模型的规格和价格。 | 399 |
| AI-Infra-Guard | [Tencent/AI-Infra-Guard](https://github.com/Tencent/AI-Infra-Guard) | 其他 | Python | 8086 | 待确认 | 腾讯朱雀实验室推出的一站式 AI 安全测试平台，可以扫描 AI 应用的漏洞和安全风险，需要接入大模型。 | 405 |
| Penrose | [penrose/penrose](https://github.com/penrose/penrose) | 其他 | TypeScript | 8034 | 待确认 | 一个开源工具，可以根据文本指令，生成可视化图形，类似于 Mermaid 和 PlantUML，但是图形能力更强大。 | 287 |
| OneUptime | [OneUptime/oneuptime](https://github.com/OneUptime/oneuptime) | 其他 | TypeScript | 7921 | 待确认 | 一个开源的服务可用性检查工具，记录服务的健康状态，如果发现服务下线，立刻发送通知，可以替代 StatusPage.io。 | 296 |
| youki | [youki-dev/youki](https://github.com/youki-dev/youki) | 其他 | Rust | 7773 | 否 | 一个用 Rust 语言写的 Docker 镜像运行器。（已迁移至 youki-dev/youki） | 269 |
| CodeGeeX2 | [zai-org/CodeGeeX2](https://github.com/zai-org/CodeGeeX2) | 其他 | Python | 7498 | 待确认 | AI 编程助手，支持 VS Code、 IntelliJ IDEA、PyCharm、GoLand、WebStorm 等 IDE 编辑器，参见介绍文章。（已迁移至 zai-org/CodeGeeX2） | 282 |
| XCodeReviewer | [lintsinghua/DeepAudit](https://github.com/lintsinghua/DeepAudit) | 其他 | Python | 7490 | 待确认 | 大模型驱动的代码审计平台，为开发者提供代码质量分析和审查服务。（已迁移至 lintsinghua/DeepAudit） | 370 |
| DeepAudit | [lintsinghua/DeepAudit](https://github.com/lintsinghua/DeepAudit) | 其他 | Python | 7490 | 待确认 | 开源的代码审计平台，通过智能体实现漏洞挖掘和自动化沙箱 PoC 验证，支持 ollama 私有部署模型，代码可不出内网。 | 378 |
| 中文搜索结果黑名单 | [cobaltdisco/Google-Chinese-Results-Blocklist](https://github.com/cobaltdisco/Google-Chinese-Results-Blocklist) | 其他 | 未知 | 7430 | 待确认 | uBlacklist 插件的网址黑名单，用来过滤谷歌、百度搜索结果里面的中文垃圾站点。 | 208 |
| MetricsGraphics.js | [metricsgraphics/metrics-graphics](https://github.com/metricsgraphics/metrics-graphics) | 其他 | TypeScript | 7386 | 待确认 | 一个基于 D3 的图表库，用来处理时间序列数据。特点是 API 简洁易用，生成的图表清晰漂亮。 | 156 |
| SQLBot | [dataease/SQLBot](https://github.com/dataease/SQLBot) | 其他 | JavaScript | 7371 | 待确认 | 一个开源 Web 服务，只要配置大模型和数据源，就可以用自然语言查询数据源，实现 text2sql。 | 372 |
| sjcl | [bitwiseshiftleft/sjcl](https://github.com/bitwiseshiftleft/sjcl) | 其他 | JavaScript | 7180 | 待确认 | 斯坦福大学推出的 JavaScript 加密库，只有 6KB，API 也很简单，但可以提供最佳的安全性。 | 112 |
| Pyre | [meta/pyre-check](https://github.com/meta/pyre-check) | 其他 | OCaml | 7180 | 待确认 | Facebook 推出 Python 的静态类型检查工具，有点像 Flowtype 对于 JS 代码的作用。（已归档；已迁移至 meta/pyre-check） | 5 |
| pixelfed | [pixelfed/pixelfed](https://github.com/pixelfed/pixelfed) | 其他 | PHP | 7177 | 待确认 | 照片分享服务 Instagram 的开源替代品，基于 ActivityPub 协议，可以与其他平台交换信息。 | 68 |
| IceCubesApp | [Dimillian/IceCubesApp](https://github.com/Dimillian/IceCubesApp) | 其他 | Swift | 7138 | 否 | 开源的社交媒体 Mastodon 的 iOS 客户端，功能比较多，还在不断开发中。 | 257 |
| TUIOS | [Gaurav-Gosain/tuios](https://github.com/Gaurav-Gosain/tuios) | 其他 | Go | 7047 | 否 | 一个很奇特的软件，终端窗口内部的窗口管理器，在一个终端里面管理多个终端对话窗口。 | 373 |
| cowrie | [cowrie/cowrie](https://github.com/cowrie/cowrie) | 其他 | Python | 6963 | 否 | 一个模拟的 SSH 服务器。很多攻击者都是 SSH 登录，你可以把这个软件在22端口启动，真正的 SSH 服务器放在另一个端口。黑客以为攻入了服务器，其实进入的是一个虚拟系统... | 76 |
| MindSearch | [InternLM/MindSearch](https://github.com/InternLM/MindSearch) | 其他 | JavaScript | 6940 | 待确认 | 开源的 AI 搜索引擎源码，类似于 Perplexity.ai。 | 314 |
| Lorien | [mbrlabs/Lorien](https://github.com/mbrlabs/Lorien) | 其他 | GDScript | 6926 | 待确认 | 一个绘图 + 笔记的画布软件，可以导出 SVG 格式。底层使用 Godot 游戏引擎，图形性能非常好，支持 Linux/Mac/Windows 系统。 | 217 |
| yabs.sh | [masonr/yet-another-bench-script](https://github.com/masonr/yet-another-bench-script) | 其他 | Shell | 6911 | 否 | 一个用来测试服务器性能的 Bash 脚本，参考这篇教程。 | 345 |
| FluxDown | [zerx-lab/FluxDown](https://github.com/zerx-lab/FluxDown) | 其他 | Rust | 6844 | 否 | 开源的多协议下载器，内置 MCP 服务器，可供 Agent 调用。 | 406 |
| lldap | [lldap/lldap](https://github.com/lldap/lldap) | 其他 | Rust | 6744 | 否 | 一个轻量级的 LDAP（一种用户认证协议）开源实现，简化了使用方法。它自带前端，可以跟很多后端应用结合，为这些应用提供身份验证服务。（已迁移至 lldap/lldap） | 222 |
| libcimbar | [sz3/libcimbar](https://github.com/sz3/libcimbar) | 其他 | C++ | 6588 | 待确认 | 一种特殊的二维码格式，可以把小于 33MB 的文件压缩成一个二维码，用他们提供的 App 扫码解压即可得到文件。 | 318 |
| MathModelAgent | [jihe520/MathModelAgent](https://github.com/jihe520/MathModelAgent) | 其他 | TeX | 6506 | 待确认 | 开源的 AI 应用，自动完成数学建模，生成一份完整的论文。 | 348 |
| markdownlint | [DavidAnson/markdownlint](https://github.com/DavidAnson/markdownlint) | 其他 | JavaScript | 6484 | 待确认 | JavaScript 语言编写的 Markdown 文章风格检查器。 | 28 |
| x11docker | [mviereck/x11docker](https://github.com/mviereck/x11docker) | 其他 | Shell | 6350 | 否 | 一个封装了显示模块的容器，可以用来通过 Docker 容器运行图形界面应用。 | 178 |
| FastExcel | [apache/fesod](https://github.com/apache/fesod) | 其他 | Java | 6321 | 待确认 | 基于 Java 语言的 Excel 文件解析工具，可以用来提取数据。（已迁移至 apache/fesod） | 329 |
| MiniSearch | [lucaong/minisearch](https://github.com/lucaong/minisearch) | 其他 | JavaScript | 6248 | 待确认 | 一个 JS 的全文搜索库，支持模糊搜索等很多功能。 | 237 |
| LaWGPT | [pengxiao-song/LaWGPT](https://github.com/pengxiao-song/LaWGPT) | 其他 | Python | 6051 | 待确认 | 基于中文法律知识的开源大语言模型，很适合用于司法考试。 | 255 |
| wireproxy | [windtf/wireproxy](https://github.com/windtf/wireproxy) | 其他 | Go | 5970 | 待确认 | 一个 wireguard 的客户端，提供本地 socks 接口。（已迁移至 windtf/wireproxy） | 206 |
| ssh-chat | [shazow/ssh-chat](https://github.com/shazow/ssh-chat) | 其他 | Go | 5928 | 待确认 | Go 语言实现的 SSH 服务端，用于登录用户之间的聊天，可以用 `ssh chat.shazow.net` 命令体验。 | 38 |
| DSVPN | [jedisct1/dsvpn](https://github.com/jedisct1/dsvpn) | 其他 | C | 5927 | 待确认 | 一个非常简单的 VPN 实现。 | 72 |
| sucrase | [alangpierce/sucrase](https://github.com/alangpierce/sucrase) | 其他 | TypeScript | 5883 | 待确认 | 一个新的 JavaScript 转码器，号称比 Babel 快20倍。 | 9 |
| Snyk | [snyk/cli](https://github.com/snyk/cli) | 其他 | TypeScript | 5735 | 待确认 | 一个开源程序，可以在本地检查 node.js 项目外部依赖模块的安全漏洞。（已迁移至 snyk/cli） | 149 |
| Vim in WebAssembly | [rhysd/vim.wasm](https://github.com/rhysd/vim.wasm) | 其他 | Vim Script | 5655 | 待确认 | 有人把 Vim 编译成了 WebAssembly，从而可以在浏览器里面使用 Vim 了。网友开玩笑，这样使用 Vim，就不会不知道如何退出了，只要点击浏览器 Tab 页右上角... | 13 |
| PageSpyWeb | [HuolalaTech/page-spy-web](https://github.com/HuolalaTech/page-spy-web) | 其他 | TypeScript | 5628 | 待确认 | 一个开源的远程调试工具，提供类似浏览器控制台的界面，进行远程调试。 | 278、340 |
| github-contributions-chart | [sallar/github-contributions-chart](https://github.com/sallar/github-contributions-chart) | 其他 | JavaScript | 5616 | 待确认 | GitHub 的用户主页有一张图，每一天就是一个小格子。你只要在这一天提交了代码，这个格子就是绿色。但是，这张图只显示过去的一年，即365个格子。 这个工具可以生成从你加入... | 4 |
| ts-migrate | [airbnb/ts-migrate](https://github.com/airbnb/ts-migrate) | 其他 | TypeScript | 5614 | 待确认 | Airbnb 公司新的开源项目，可以将 JavaScript 代码转成 TypeScript 代码。 | 121 |
| Lan Mouse | [feschber/lan-mouse](https://github.com/feschber/lan-mouse) | 其他 | Rust | 5609 | 待确认 | 一个开源软件，使用同一个鼠标和键盘，控制局域网的多台电脑。 | 298 |
| AxonHub | [looplj/axonhub](https://github.com/looplj/axonhub) | 其他 | Go | 5573 | 待确认 | 开源的 AI 网关应用，为不同的 AI 模型提供统一的 API 兼容层，配备 Web 控制面板。 | 368 |
| TagUI-Python | [tebelorg/RPA-Python](https://github.com/tebelorg/RPA-Python) | 其他 | Python | 5506 | 待确认 | 一个 Python 的自动化模块，可以自己编写脚本，完成浏览器自动化、键盘自动化、鼠标自动化等操作。（已迁移至 tebelorg/RPA-Python） | 72 |
| Echo Loop | [echo-loop/Echo-Loop](https://github.com/echo-loop/Echo-Loop) | 其他 | Dart | 5321 | 待确认 | 开源的英语听说训练 App。 | 398 |
| writefreely | [writefreely/writefreely](https://github.com/writefreely/writefreely) | 其他 | Go | 5317 | 待确认 | 一个 Go 语言写的博客软件，类似 WordPress，特点是非常简洁。（已迁移至 writefreely/writefreely） | 35 |
| Superjson | [ravionhq/superjson](https://github.com/ravionhq/superjson) | 其他 | TypeScript | 5293 | 待确认 | 一个 JavaScript 模块，用于字符串和 JSON 数据的互相转换，支持多种 JSON 不支持的数据格式。（已迁移至 ravionhq/superjson） | 295 |
| Go-Diagrams | [blushft/go-diagrams](https://github.com/blushft/go-diagrams) | 其他 | Go | 5242 | 待确认 | 一个 Go 语言的图表生成软件。 | 128 |
| Chili3D | [xiangechen/chili3d](https://github.com/xiangechen/chili3d) | 其他 | TypeScript | 5113 | 待确认 | 基于浏览器的 3D CAD 软件，代码开源。 | 352 |
| 百度脑图 | [NaoTu/DesktopNaotu](https://github.com/NaoTu/DesktopNaotu) | 其他 | TypeScript | 5091 | 待确认 | 一个免费、开源、好用的思维导图工具。离线版可以跨平台使用，支持 Windows、Linux、Mac OS。 | 29 |
| the great suspender | [greatsuspender/thegreatsuspender](https://github.com/greatsuspender/thegreatsuspender) | 其他 | JavaScript | 5073 | 待确认 | Chrome 以吃内存著称。这个插件可以冻结不使用的 tab，以释放内存。（已迁移至 greatsuspender/thegreatsuspender） | 28 |
| Google CTF 的试题 | [google/google-ctf](https://github.com/google/google-ctf) | 其他 | Python | 5071 | 待确认 | 这个是试题库，收集了 Google 主办的黑客安全大赛 CTF 的题目。 | 5 |
| Danfo.js | [javascriptdata/danfojs](https://github.com/javascriptdata/danfojs) | 其他 | TypeScript | 5071 | 待确认 | 一个提供跟 Pandas 相同功能的 JS 数学计算库。（已迁移至 javascriptdata/danfojs） | 120 |
| BitFun | [openBitFun/OpenBitFun](https://github.com/openBitFun/OpenBitFun) | 其他 | Rust | 5029 | 待确认 | 开源的 AI 编程 IDE，类似于 Cursor。（已迁移至 openBitFun/OpenBitFun） | 386 |
| 幕境 | [tangshimin/MuJing](https://github.com/tangshimin/MuJing) | 其他 | Kotlin | 5003 | 待确认 | 英语学习软件，用户上传原版视频和字幕，软件会自动生成词库。以后播放视频时，遇到词库里面的单词，该词就会以弹幕形式自动展示释义。 | 244 |
| nvidia-patch | [keylase/nvidia-patch](https://github.com/keylase/nvidia-patch) | 其他 | Python | 4943 | 待确认 | Nvidia 显示卡配合 FFmpeg 进行视频编码时，有并发数量限制（3路并发），这个补丁可以突破这一限制。 | 134 |
| color | [Qix-/color](https://github.com/Qix-/color) | 其他 | JavaScript | 4932 | 待确认 | 一个 JavaScript 的颜色操作库，可以使用各种方法对颜色进行操作。 | 72 |
| gameboy.live | [HFO4/gameboy.live](https://github.com/HFO4/gameboy.live) | 其他 | Go | 4905 | 待确认 | 一个开源软件，可以启动 Gameboy 服务，使用 Telnet 连线上去玩。 | 61 |
| DashPlayer | [solidSpoon/DashPlayer](https://github.com/solidSpoon/DashPlayer) | 其他 | TypeScript | 4785 | 待确认 | 一款专为英语学习打造的开源视频播放器，支持生成双语字幕，进行精听或泛听练习。 | 300 |
| MTranServer | [xxnuo/MTranServer](https://github.com/xxnuo/MTranServer) | 其他 | C++ | 4780 | 否 | 开源的离线翻译服务器，号称资源消耗低，CPU + 1G 内存即可运行，支持调用沉浸式翻译。 | 340 |
| bruno simon | [brunosimon/folio-2019](https://github.com/brunosimon/folio-2019) | 其他 | JavaScript | 4749 | 待确认 | 这是很久以来，我见过的最酷主页，整个页面都是 3D 的。页面源码是开源的。 | 83 |
| 懒人客服 | [cs-lazy-tools/ChatGPT-On-CS](https://github.com/cs-lazy-tools/ChatGPT-On-CS) | 其他 | TypeScript | 4730 | 待确认 | 一个 AI 自动回复的客服软件，支持微信、千牛、抖店等多个平台。（已迁移至 cs-lazy-tools/ChatGPT-On-CS） | 298 |
| RATH | [Kanaries/Rath](https://github.com/Kanaries/Rath) | 其他 | TypeScript | 4690 | 待确认 | 开源的数据分析和数据可视化工具，只需要导入数据，它自动进行数据分析，找出规律，生成可视化视图。 | 242 |
| Aurora | [linhaojun857/aurora](https://github.com/linhaojun857/aurora) | 其他 | Java | 4648 | 否 | 一个在校大学生开源的博客系统，后端基于 Java 的 Spring Boot，前端基于 Vue，自带管理后台。 | 231 |
| Running page | [yihong0618/running_page](https://github.com/yihong0618/running_page) | 其他 | TypeScript | 4601 | 待确认 | 国产的跑步数据管理软件，可以备份 Nike、Runtastic（Adidas Run）、佳明的 gpx 跑步数据，生成个人的跑步主页。 | 131 |
| wechat-format | [lyricat/wechat-format](https://github.com/lyricat/wechat-format) | 其他 | JavaScript | 4554 | 待确认 | 微信公号编辑器，可以把 Markdown 代码转为微信公号格式。 | 47 |
| Neko Master | [foru17/neko-master](https://github.com/foru17/neko-master) | 其他 | TypeScript | 4542 | 待确认 | 网络流量的轻量级分析面板，展示与统计本地网关的流量数据。 | 385 |
| Timeshift | [linuxmint/timeshift](https://github.com/linuxmint/timeshift) | 其他 | Vala | 4386 | 待确认 | Linux 的时光机器，定期对文件系统生成增量快照，可以返回到指定时点。 | 337 |
| UserLAnd | [CypherpunkArmory/UserLAnd](https://github.com/CypherpunkArmory/UserLAnd) | 其他 | 未知 | 4365 | 待确认 | 安卓手机安装 Linux 发行版的 App。 | 52、151 |
| 东京地铁实时 3D 地图 | [nagix/mini-tokyo-3d](https://github.com/nagix/mini-tokyo-3d) | 其他 | JavaScript | 4271 | 待确认 | 这是一个 3D 地图，实时显示每一部地铁列车的位置。它的源码看这里。 | 203 |
| Cheetah | [leetcode-mafia/cheetah](https://github.com/leetcode-mafia/cheetah) | 其他 | Swift | 4246 | 待确认 | 这个工具用于远程面试，它会把面试官的提问自动转成文字（Whisper 模型），传给 OpenAI，然后将结果显示在你的屏幕上。 | 250 |
| VS Code Pets | [tonybaloney/vscode-pets](https://github.com/tonybaloney/vscode-pets) | 其他 | TypeScript | 4220 | 待确认 | 一个 VS Code 插件，会在编辑器界面插入一个小宠物（小猫、小狗、小鸭等），显示不同动画，提升工作效率。 | 335 |
| talk | [vasanthv/ahey](https://github.com/vasanthv/ahey) | 其他 | JavaScript | 4176 | 待确认 | 一个开源的 Web 视频对话软件，把 URL 发给对方，就可以在浏览器进行视频对话，不需要下载和注册。（已迁移至 vasanthv/ahey） | 124、263 |
| microfeed | [microfeed/microfeed](https://github.com/microfeed/microfeed) | 其他 | TypeScript | 4161 | 待确认 | 一个部署在 Cloudflare 上面的轻量级 CMS（内容管理系统）。 | 247 |
| super-inspire-end | [instantbox/instantbox](https://github.com/instantbox/instantbox) | 其他 | Python | 4160 | 否 | 使用 Docker 起一个 Linux 系统的容器，然后就可以在浏览器访问 Docker 里面的 Linux 系统。（已迁移至 instantbox/instantbox） | 44 |
| WSL Distro Manager | [bostrot/wslmanager](https://github.com/bostrot/wslmanager) | 其他 | Dart | 4112 | 待确认 | 一个开源 Windows 应用，通过图形界面管理 Windows Subsystem for Linux（WSL）发行版。（已迁移至 bostrot/wslmanager） | 388 |
| Imagor | [cshum/imagor](https://github.com/cshum/imagor) | 其他 | Go | 4091 | 否 | 一个 Go 语言写的图像处理服务器，可以快速返回各种大小的图像缩略图。 | 193 |
| 捕风记录仪 | [yuka-friends/Windrecorder](https://github.com/yuka-friends/Windrecorder) | 其他 | Python | 3989 | 待确认 | 一款开源的 Windows 应用，自动在后台以小尺寸记录出现过的所有屏幕内容，并对文本或图像描述进行 OCR，以便查询。 | 291 |
| EternalTerminal | [MisterTea/EternalTerminal](https://github.com/MisterTea/EternalTerminal) | 其他 | C++ | 3983 | 待确认 | 基于 SSH 的远程登录工具，自动重连上一次的会话，即不会发生会话中断。 | 371 |
| 黑苹果安装学院 | [huangyz0918/Hackintosh-Installer-University](https://github.com/huangyz0918/Hackintosh-Installer-University) | 其他 | Rich Text Format | 3974 | 待确认 | 自从苹果采用 Intel 的处理器，OS X 被黑客破解后可以安装在 Intel CPU 与部分 AMD CPU 的机器上。从而出现了一大批非苹果设备而使用苹果操作系统的机器...（已归档） | 6 |
| Notify | [nikoksr/notify](https://github.com/nikoksr/notify) | 其他 | Go | 3939 | 待确认 | 一个 Go 语言的库，用来通过各种渠道向用户发通知，支持 Discord、Email、Microsoft Teams、Slack、Telegram 等。 | 146 |
| Bing Wallpaper | [niumoo/bing-wallpaper](https://github.com/niumoo/bing-wallpaper) | 其他 | Java | 3935 | 待确认 | 这个项目使用 GitHub Actions，收集 Bing 搜索引擎每天的壁纸，提供下载，详见这篇说明文章。 | 148、214 |
| Triangula | [rh12503/triangula](https://github.com/rh12503/triangula) | 其他 | Go | 3882 | 待确认 | 这个开源软件可以将照片转为三角形图案。 | 157 |
| laravel-s | [hhxsv5/laravel-s](https://github.com/hhxsv5/laravel-s) | 其他 | PHP | 3870 | 待确认 | 一个 PHP 的胶水项目，将 Swoole 用于 Laravel 项目。 | 55 |
| Termora | [TermoraDev/termora](https://github.com/TermoraDev/termora) | 其他 | Kotlin | 3866 | 待确认 | 开源的终端模拟器，可以当作 SSH 客户端使用，支持 Windows，macOS 和 Linux，采用 Kotlin/JVM 开发。 | 333 |
| ow | [sindresorhus/ow](https://github.com/sindresorhus/ow) | 其他 | TypeScript | 3861 | 待确认 | JavaScript 语言没有类型检查，运行时无法知道函数的参数是否为指定的类型。这个库就用来检查函数参数的类型，如果不符合要求就抛错。 | 6 |
| 水杉输入法 | [metasequoiaime/msime-windows](https://github.com/metasequoiaime/msime-windows) | 其他 | C++ | 3823 | 待确认 | 开源的 Windows 输入法。（已迁移至 metasequoiaime/msime-windows） | 407 |
| dust3d | [huxingyi/dust3d](https://github.com/huxingyi/dust3d) | 其他 | C++ | 3793 | 待确认 | 开源的 3D 建模软件，适用于游戏开发，3D打印等。 | 50 |
| Melody | [foamzou/melody](https://github.com/foamzou/melody) | 其他 | JavaScript | 3738 | 待确认 | 个人用户的音乐管理工具，可以在网上搜索歌曲，然后一键下载或者上传到云盘。 | 218 |
| Gitter | [nslogx/Gitter](https://github.com/nslogx/Gitter) | 其他 | JavaScript | 3680 | 待确认 | GitHub 的微信小程序客户端，代码开源。（已迁移至 nslogx/Gitter） | 61 |
| OpenClaw-Docker-CN-IM | [justlovemaki/openclaw-china-docker](https://github.com/justlovemaki/openclaw-china-docker) | 其他 | Shell | 3672 | 否 | AI 机器人 OpenClaw 的一个中文环境 Docker 封装，加入了飞书、钉钉、企业微信、QQ 等主流中国 IM 插件。 另有在安卓手机的 Termux 环境里，一键部...（已迁移至 justlovemaki/openclaw-china-docker） | 384 |
| TypeID | [jetify-com/typeid](https://github.com/jetify-com/typeid) | 其他 | Go | 3669 | 待确认 | 唯一身份识别码 UUIDv7 的改进版，加上了类型前缀。 | 350 |
| AllinSSL | [allinssl/allinssl](https://github.com/allinssl/allinssl) | 其他 | TypeScript | 3647 | 待确认 | 开源的 SSL 证书自动化管理平台，集证书申请、管理、部署和监控于一体。 | 348 |
| ArtLine | [vijishmadhavan/ArtLine](https://github.com/vijishmadhavan/ArtLine) | 其他 | Jupyter Notebook | 3640 | 待确认 | 一个深度学习项目，将照片转为线条素描画，这里有可以运行的 Demo（Flask 应用）。 | 141 |
| py-xiaozhi | [huangjunsen0406/py-xiaozhi](https://github.com/huangjunsen0406/py-xiaozhi) | 其他 | Python | 3594 | 待确认 | 一个使用 Python 实现的小智语音助手，支持语音交互、物联网设备控制、联网音乐播放等功能，无需专用硬件。 | 345 |
| ikonate | [mikolajdobrucki/ikonate](https://github.com/mikolajdobrucki/ikonate) | 其他 | JavaScript | 3583 | 待确认 | 一套开源的 SVG 图标。 | 58 |
| Release | [vercel/release](https://github.com/vercel/release) | 其他 | JavaScript | 3582 | 待确认 | 一个 Node.js 库，一键生成软件包的 changelog。（已归档） | 127 |
| jsinspect | [danielstjules/jsinspect](https://github.com/danielstjules/jsinspect) | 其他 | JavaScript | 3575 | 待确认 | 软件项目中，同一段逻辑不应该有多个实现。jsinspect 就是用来查出重复代码的工具。 | 17 |
| MyPerf4J | [LinShunKang/MyPerf4J](https://github.com/LinShunKang/MyPerf4J) | 其他 | Java | 3564 | 待确认 | Java 应用的性能监控工具。 | 43 |
| honkit | [honkit/honkit](https://github.com/honkit/honkit) | 其他 | TypeScript | 3538 | 待确认 | GitBook 官方不再维护开源版本后，其他人分叉继续开发的版本。 | 115 |
| Srcbook | [srcbookdev/srcbook](https://github.com/srcbookdev/srcbook) | 其他 | TypeScript | 3478 | 待确认 | 一个开源编程平台，给出文字描述，然后通过 AI 生成 JS 的全栈应用。 | 324、420 |
| Seer | [epasveer/seer](https://github.com/epasveer/seer) | 其他 | C++ | 3472 | 待确认 | 调试工具 gdb 的图形界面。 | 245 |
| Agent.exe | [corbt/agent.exe](https://github.com/corbt/agent.exe) | 其他 | TypeScript | 3456 | 待确认 | 开源的 Windows 应用，使用自然语言操作你的电脑，上图是用它自动点披萨，底层是 Claude 模型。 | 322 |
| ROAPI | [roapi/roapi](https://github.com/roapi/roapi) | 其他 | Rust | 3437 | 否 | 一个 API 服务器，不用编写任何代码，就可以把 JSON 文件或 CSV 文件转成 API 服务，自动提供 REST、GraphQL、SQL 接口，参见这篇教程。 | 184 |
| Linly-Dubbing | [Kedreamix/Linly-Dubbing](https://github.com/Kedreamix/Linly-Dubbing) | 其他 | Jupyter Notebook | 3399 | 待确认 | AI 视频配音的开源工具，自动将外语视频改成中文配音。 | 315 |
| Actionsflow | [actionsflow/actionsflow](https://github.com/actionsflow/actionsflow) | 其他 | TypeScript | 3374 | 待确认 | 一个 GitHub Actions 的模板库，用于对网上各种数据源，进行自动化组合操作，类似于 IFTTT。 | 128 |
| txiki.js | [saghul/txiki.js](https://github.com/saghul/txiki.js) | 其他 | C | 3352 | 待确认 | 一个极小化的 JavaScript 运行时，跟 Node.js 类似，但只有 1.8MB。 | 172 |
| Suno AI API | [gcui-art/suno-api](https://github.com/gcui-art/suno-api) | 其他 | TypeScript | 3345 | 待确认 | 一个开源项目，为 Suno AI 提供 API，用于“文生音乐”。 另有一个类似项目，提供非官方的 Web 客户端。 | 297 |
| OpenZL | [meta/openzl](https://github.com/meta/openzl) | 其他 | C++ | 3339 | 否 | Meta 公司新推出的一种压缩工具，适合压缩结构化数据（比如数据库），压缩比更高，速度更快，参见介绍文章。（已迁移至 meta/openzl） | 370 |
| SubsTracker | [wangwangit/SubsTracker](https://github.com/wangwangit/SubsTracker) | 其他 | JavaScript | 3320 | 待确认 | 基于 Cloudflare Workers 的订阅管理系统，可以发送各种订阅的到期通知，通过 Telegram、Webhook 等通知渠道。 | 391 |
| Maestral | [samschott/maestral](https://github.com/samschott/maestral) | 其他 | Python | 3318 | 待确认 | Dropbox 的非官方开源客户端，支持 Mac 和 Linux，特点是资源占用少，简单易用。（已归档） | 173 |
| LaunchNext | [RoversX/LaunchNext](https://github.com/RoversX/LaunchNext) | 其他 | Swift | 3306 | 待确认 | macOS 的新版移除了 Launchpad，新的界面很难用，这是它的开源替代品。 | 395 |
| seekdb | [oceanbase/seekdb](https://github.com/oceanbase/seekdb) | 其他 | C++ | 3288 | 否 | OceanBase 团队推出的一款开源 AI 数据库，支持向量计算，兼容 MySQL。 | 375 |
| Mind elixir | [SSShooter/mind-elixir-core](https://github.com/SSShooter/mind-elixir-core) | 其他 | TypeScript | 3232 | 待确认 | 一个浏览器的思维导图 JS 内核。 | 112 |
| 耗子面板 | [acepanel/panel](https://github.com/acepanel/panel) | 其他 | Go | 3131 | 否 | Go 语言开发的服务器管理面板。（已迁移至 acepanel/panel） | 349 |
| easy-monitor | [hyj1991/easy-monitor](https://github.com/hyj1991/easy-monitor) | 其他 | JavaScript | 3128 | 待确认 | Node.js 应用的性能监控工具，可以定位线上故障。代码开源，支持私有部署。 | 117 |
| ContainerSSH | [ContainerSSH/ContainerSSH](https://github.com/ContainerSSH/ContainerSSH) | 其他 | Go | 3116 | 否 | 一个 SSH 服务器。用户使用 ssh 登陆时，它会自动启动一个容器，让用户登陆到这个容器里面，而不是登陆到底层机器，用户不会觉察。 | 232 |
| Subtrace | [subtrace/subtrace](https://github.com/subtrace/subtrace) | 其他 | Go | 3114 | 否 | 一个开源的 Docker 应用，在浏览器里观察本机 Docker 容器的网络通信。 | 385 |
| asmttpd | [nemasu/asmttpd](https://github.com/nemasu/asmttpd) | 其他 | Assembly | 3094 | 否 | asmttpd 是一个用汇编语言写的 Web 服务器，非常小，二进制包只有 6KB，功能比较少，但性能很好。 | 15 |
| go-pry | [d4l3k/go-pry](https://github.com/d4l3k/go-pry) | 其他 | Go | 2999 | 待确认 | Go 语言互动式的 REPL 环境，可以直接运行 Go 脚本。 | 69 |
| ALTCHA | [altcha-org/altcha](https://github.com/altcha-org/altcha) | 其他 | TypeScript | 2995 | 待确认 | 开源的 Captcha 替代品，用来过滤掉机器人，有开源版。 | 400 |
| curl-impersonate | [lexiforest/curl-impersonate](https://github.com/lexiforest/curl-impersonate) | 其他 | Python | 2974 | 待确认 | 一个 curl 的改写版，使其发出的 HTTP 请求就像 Chrome/Firefox 发出的。 | 332 |
| DocHub | [TruthHun/DocHub](https://github.com/TruthHun/DocHub) | 其他 | Go | 2948 | 待确认 | 个人写的百度文库的开源仿制品。 | 7 |
| PhoenixGo | [Tencent/PhoenixGo](https://github.com/Tencent/PhoenixGo) | 其他 | C++ | 2917 | 待确认 | 腾讯公司根据 AlphaGo 的论文，实现的开源围棋软件。 | 6 |
| Cordys CRM | [1Panel-dev/CordysCRM](https://github.com/1Panel-dev/CordysCRM) | 其他 | Java | 2913 | 待确认 | 开源的 AI CRM 系统（客户关系管理系统）。 | 373 |
| impala | [pythops/impala](https://github.com/pythops/impala) | 其他 | Rust | 2911 | 待确认 | Linux 平台管理 WiFi 的一个终端应用。 | 375 |
| WordPress 版微信小程序 | [iamxjb/winxin-app-watch-life.net](https://github.com/iamxjb/winxin-app-watch-life.net) | 其他 | JavaScript | 2909 | 待确认 | 将 WordPress 应用转为微信小程序。 | 49 |
| github-elements | [github/github-elements](https://github.com/github/github-elements) | 其他 | JavaScript | 2905 | 待确认 | 这个仓库收集了 GitHub 发布的官方 Web Components 组件，目前有17个，都是 GitHub 官网实际在使用的项目。 | 159 |
| DeepLearning Interview Awesome 2024 | [315386775/DeepLearing-Interview-Awesome-2024](https://github.com/315386775/DeepLearing-Interview-Awesome-2024) | 其他 | 未知 | 2893 | 待确认 | 这个仓库收集 AI 的 面试题库。 | 297 |
| OpenAI Privacy Filter | [openai/privacy-filter](https://github.com/openai/privacy-filter) | 其他 | Python | 2855 | 待确认 | 如何才能避免把敏感信息（比如姓名、地址、电话、密码）发给大模型？ OpenAI 给出了答案：Privacy Filter。这是一个本地运行的大模型，它先处理后再发给线上大模型... | 394 |
| HyperFormula | [handsontable/hyperformula](https://github.com/handsontable/hyperformula) | 其他 | TypeScript | 2848 | 否 | Excel 公式的 JS 版，目前有300多个公式。同时，这个库也提供数据操作功能，可以用作电子表格的后端。 | 174 |
| trzsz-ssh | [trzsz/trzsz-ssh](https://github.com/trzsz/trzsz-ssh) | 其他 | Go | 2819 | 否 | 用 Go 实现的 ssh 客户端，可以记住登陆过的服务器，内置支持上传和下载文件。 | 259 |
| Ezno | [kaleidawave/ezno](https://github.com/kaleidawave/ezno) | 其他 | Rust | 2727 | 待确认 | 一个用 Rust 语言写的 TypeScript 编译器，目标是作为官方 tsc 的替代品。 | 259 |
| NginxPulse | [likaia/nginxpulse](https://github.com/likaia/nginxpulse) | 其他 | Go | 2725 | 待确认 | 开源的 Nginx 访问日志分析与可视化面板，提供实时统计、PV 过滤、IP 归属地、客户端解析。 | 381 |
| Spring Native | [spring-attic/spring-native](https://github.com/spring-attic/spring-native) | 其他 | Java | 2688 | 待确认 | Spring 官方的一个实验性开源工具，可以将 Spring 应用打包成可执行文件，没有 JVM 也能运行。（已归档；已迁移至 spring-attic/spring-native） | 192 |
| paint-board | [LHRUN/paint-board](https://github.com/LHRUN/paint-board) | 其他 | TypeScript | 2657 | 待确认 | 一个开源的 Web 画板，基于 canvas。 | 243、286 |
| stitching | [OpenStitching/stitching](https://github.com/OpenStitching/stitching) | 其他 | Python | 2652 | 待确认 | 一个 Python 软件包，用于将多幅照片合成一幅。（已迁移至 OpenStitching/stitching） | 255 |
| Skia Canvas | [samizdatco/skia-canvas](https://github.com/samizdatco/skia-canvas) | 其他 | Rust | 2640 | 否 | 一个 Node.js 库，可以在服务器渲染出 SVG 图片的展示效果，将 SVG 代码转为图片下载。 | 124 |
| goboy | [Humpheh/goboy](https://github.com/Humpheh/goboy) | 其他 | Go | 2639 | 待确认 | 跨平台的 Gameboy 游戏模拟器。 | 37 |
| 哈利路亚英文输入法 | [dongyuwei/hallelujahIM](https://github.com/dongyuwei/hallelujahIM) | 其他 | Objective-C++ | 2616 | 待确认 | 这是 Mac 平台上一款智能英语输入法，可以提示单词拼写和中文解释。 | 68 |
| Hacker News 每日播报 | [miantiao-me/hacker-podcast](https://github.com/miantiao-me/hacker-podcast) | 其他 | TypeScript | 2615 | 待确认 | 每天自动抓取 Hacker News 热门文章，通过 AI 生成中文播客。（已迁移至 miantiao-me/hacker-podcast） | 340 |
| GoMusic | [Bistutu/GoMusic](https://github.com/Bistutu/GoMusic) | 其他 | Go | 2612 | 待确认 | 音乐迁移助手，将网易云音乐、QQ 音乐的歌单，迁移至 Apple/Youtube/Spotify Music。 | 281 |
| AirGuard | [seemoo-lab/AirGuard](https://github.com/seemoo-lab/AirGuard) | 其他 | Kotlin | 2608 | 待确认 | 一个安卓 App，用来检查是否有 AirTag 在追踪你。 | 181 |
| fishdraw | [LingDong-/fishdraw](https://github.com/LingDong-/fishdraw) | 其他 | JavaScript | 2572 | 待确认 | 一个 JS 脚本，可以自动生成鱼的图形。这里还有一个可以自动画树的库。 | 176 |
| Cyberbrain | [laike9m/Cyberbrain](https://github.com/laike9m/Cyberbrain) | 其他 | Python | 2536 | 待确认 | 一个 VS Code 插件，提供 Python 程序的可视化调试环境。 | 137 |
| atree | [anvaka/atree](https://github.com/anvaka/atree) | 其他 | JavaScript | 2501 | 待确认 | 使用正弦函数绘制一棵圣诞树。 | 41 |
| Diagram Maker | [awslabs/diagram-maker](https://github.com/awslabs/diagram-maker) | 其他 | TypeScript | 2416 | 待确认 | 亚马逊推出的开源流程图制作工具。（已归档） | 129 |
| DiffRhythm | [ASLP-lab/DiffRhythm](https://github.com/ASLP-lab/DiffRhythm) | 其他 | Python | 2406 | 待确认 | 西北工业大学 ASLP 实验室开发的一个 AI 音乐生成模型。 | 340 |
| licia | [liriliri/licia](https://github.com/liriliri/licia) | 其他 | JavaScript | 2383 | 待确认 | 这个库收集 Web 开发的各种 JavaScript 小工具，使得开发者只用加载它一个库即可，跟 lodash 的思路有点像。 | 69 |
| AppPorts | [wzh4869/AppPorts](https://github.com/wzh4869/AppPorts) | 其他 | Swift | 2379 | 待确认 | 一个开源应用，将 macOS 应用程序迁移至外部存储，同时保持这些应用的正常运行，可以随时还原。 | 399 |
| oxdraw | [RohanAdwankar/oxdraw](https://github.com/RohanAdwankar/oxdraw) | 其他 | Rust | 2363 | 待确认 | 一个 Rust 语言编写的 Web 服务，用来可视化生成图表，同时给出对应的 Mermaid 语法代码。 | 371 |
| TEN VAD | [TEN-framework/ten-vad](https://github.com/TEN-framework/ten-vad) | 其他 | C | 2339 | 待确认 | 一个轻量级 AI 模型，检测音频帧中是否存在人声。 | 351 |
| wave-share | [ggerganov/wave-share](https://github.com/ggerganov/wave-share) | 其他 | C++ | 2315 | 待确认 | 一个概念性项目，两台计算机通过声波通信！A 计算机把数据转成音频，通过喇叭发声；B 计算机听到后，对声波解码，从而与 A 建立 WebRTC 的点对点连接。要不是这种通信速率... | 127 |
| MCP Gateway | [AmoyLab/Unla](https://github.com/AmoyLab/Unla) | 其他 | TypeScript | 2285 | 待确认 | 一个 Go 语言写的网关服务，将已有的 API 转成 MCP 服务，无需改动任何代码。（已迁移至 AmoyLab/Unla） | 346 |
| DownGit | [MinhasKamal/DownGit](https://github.com/MinhasKamal/DownGit) | 其他 | JavaScript | 2283 | 待确认 | 这个开源工具可以为任何 GitHub 目录或文件，生成下载链接，即点击下载代码库的任意子目录。 | 61 |
| Nature 编程语言 | [naxlang/nax](https://github.com/naxlang/nax) | 其他 | C | 2257 | 待确认 | 网友发明的一种编程语言，语法追求简洁优雅、符合直觉。（已迁移至 naxlang/nax） | 255 |
| 简历警察 | [itMrBoy/resumePolice](https://github.com/itMrBoy/resumePolice) | 其他 | 未知 | 2249 | 待确认 | AI 开发平台 Dify 的插件，让 AI 修改简历，具体的修改点可以参考它的提示词。 | 359 |
| X File Storage | [dromara/x-file-storage](https://github.com/dromara/x-file-storage) | 其他 | Java | 2232 | 待确认 | 一个 Java 软件包，用于文件上传，一行代码适配各种国内存储平台。 | 311 |
| code996 | [hellodigua/code996](https://github.com/hellodigua/code996) | 其他 | TypeScript | 2165 | 待确认 | 一款开源的分析工具，统计 Git 项目的 commit 时间分布，推导出这个项目的编码工作强度。 | 207、376 |
| Websoft9 | [Websoft9/websoft9](https://github.com/Websoft9/websoft9) | 其他 | Python | 2135 | 待确认 | 开源的应用托管平台，预置了200多种应用的部署模板，通过它可以一键部署这些应用。 | 304 |
| WebAV | [WebAV-Tech/WebAV](https://github.com/WebAV-Tech/WebAV) | 其他 | TypeScript | 2108 | 待确认 | Chrome 94 开放了 WebCodecs API，意味着 JS 也能处理音视频了。这是一个实验性项目，尝试提供简单易用的 API 在浏览器中处理音视频数据。（已迁移至 WebAV-Tech/WebAV） | 263 |
| node-jvm | [YaroslavGaponov/node-jvm](https://github.com/YaroslavGaponov/node-jvm) | 其他 | JavaScript | 2102 | 待确认 | 一个用 Node.js 实现的 JVM，实现的非常简洁清晰，方便学习。 | 71 |
| Sonic | [go-sonic/sonic](https://github.com/go-sonic/sonic) | 其他 | Go | 2094 | 待确认 | 一个 Go 语言开发的博客平台，支持 Linux/Windows/macOS，系统资源占用小，自带管理后台。 | 230 |
| Simple Admin | [suyuan32/simple-admin-core](https://github.com/suyuan32/simple-admin-core) | 其他 | Go | 2070 | 否 | 一个 Go 语言写的微服务后端管理系统。 | 224 |
| LogTape | [dahlia/logtape](https://github.com/dahlia/logtape) | 其他 | TypeScript | 2062 | 待确认 | JS 日志库，号称性能好，功能强，参见介绍文章。 | 354 |
| cartoonify | [danmacnish/cartoonify](https://github.com/danmacnish/cartoonify) | 其他 | Python | 2050 | 待确认 | 今年的最有创意发明：自制的"拍立得"照相机，拍出来的不是照片，而是卡通图片！它的内部是摄像头+树莓派+热敏打印机。获得照片以后，自动调用谷歌的服务，处理成卡通图片，然后打印出来。 | 13 |
| dockerpi | [lukechilds/dockerpi](https://github.com/lukechilds/dockerpi) | 其他 | Dockerfile | 2044 | 否 | 一个 Docker 镜像文件，可以在 x86 计算机上运行树莓派环境。这里的重点是树莓派是 ARM 架构，所以等于在 x86 架构上模拟 ARM 架构。 | 92 |
| sandman2 | [jeffknupp/sandman2](https://github.com/jeffknupp/sandman2) | 其他 | Python | 2043 | 否 | 一个 Python 语言的数据库适配库，可以为各种数据库自动生成 RESTful 接口。 | 70 |
| maid | [egoist/maid](https://github.com/egoist/maid) | 其他 | JavaScript | 2031 | 待确认 | Node 项目的任务运行器，特点是用 Markdown 格式写配置文件。 | 10 |
| EasyNode | [chaos-zhu/easynode](https://github.com/chaos-zhu/easynode) | 其他 | Dart | 2026 | 否 | 简易的个人 Linux 服务器管理面板（基于Node.js），前后端都开源。 | 242 |
| jsonstore.io | [bluzi/jsonstore](https://github.com/bluzi/jsonstore) | 其他 | JavaScript | 2023 | 待确认 | 通过 HTTP Header 读写 JSON 数据的免费 datastore。（已归档） | 1 |
| Yaade | [EsperoTech/yaade](https://github.com/EsperoTech/yaade) | 其他 | JavaScript | 1993 | 待确认 | 一个开源的 API 开发环境，相当于开源的 Postman。 | 208 |
| Snippai | [xyTom/snippai](https://github.com/xyTom/snippai) | 其他 | TypeScript | 1978 | 待确认 | 跨平台的 AI 智能截图工具，可以识别并提取公式、表格、代码、图片和文字。 | 360 |
| HypeScript | [ronami/HypeScript](https://github.com/ronami/HypeScript) | 其他 | TypeScript | 1966 | 待确认 | 一个 TypeScript 库，用来获取 TypeScript 编译器对一段代码的报错。看上去很有意思，还能写出这样的库，但想不出有什么用途。 | 224 |
| Nolibox Creator | [carefree0910/carefree-creator](https://github.com/carefree0910/carefree-creator) | 其他 | Jupyter Notebook | 1931 | 待确认 | 这个开源项目为 Stable Diffusion 模型提供一个好用的 WebUI，各种参数都可以调整。 | 229 |
| Ada | [ada-url/ada](https://github.com/ada-url/ada) | 其他 | C++ | 1926 | 待确认 | 一个 URL 解析器，符合最新规范，使用 C++ 编写，可以快速处理 URL。 | 288 |
| WallpaperMachine | [MMFoundation/WallpaperMachine](https://github.com/MMFoundation/WallpaperMachine) | 其他 | Swift | 1926 | 待确认 | 开源的 macOS 动态壁纸应用，在 Mac 上运行 Wallpaper Engine 壁纸。（已迁移至 MMFoundation/WallpaperMachine） | 414 |
| lip-reading-deeplearning | [astorfi/lip-reading-deeplearning](https://github.com/astorfi/lip-reading-deeplearning) | 其他 | Python | 1911 | 待确认 | 一个使用深度学习，从嘴唇变化识别语言的库。 | 29 |
| DenoDB | [eveningkid/denodb](https://github.com/eveningkid/denodb) | 其他 | TypeScript | 1911 | 否 | 一个 Deno 专用的数据库 ORM 库，支持 MySQL、SQLite、MariaDB、PostgreSQL 和 MongoDB。 | 166 |
| MuseBot | [yincongcyincong/MuseBot](https://github.com/yincongcyincong/MuseBot) | 其他 | Go | 1907 | 待确认 | 一个接入聊天软件的智能机器人，实现了 AI 对话与智能回复，支持多种大模型，可以接入 Telegram、飞书、钉钉、微信等平台。 | 370 |
| Nezha | [hanshuaikang/nezha](https://github.com/hanshuaikang/nezha) | 其他 | TypeScript | 1900 | 待确认 | 开源的 AI 编程任务管理器，快速切换多任务管理，集成了原生终端、会话管理、代码编辑、Git 等功能，大小不到 10MB。 | 394 |
| x-crawl | [coder-hxl/x-crawl](https://github.com/coder-hxl/x-crawl) | 其他 | TypeScript | 1886 | 待确认 | 一个 Node.js 爬虫库，用法灵活，功能较多，内置了 puppeteer。 | 250、297 |
| maza | [tanrax/maza-ad-blocking](https://github.com/tanrax/maza-ad-blocking) | 其他 | Shell | 1875 | 待确认 | 一个本地的广告拦截器，通过封锁 DNS 达到拦截广告的目的。它的特点就是非常简单，就是一个 Bash 脚本，可以作为学习脚本编程的范例。 | 121 |
| Elog | [LetTTGACO/elog](https://github.com/LetTTGACO/elog) | 其他 | TypeScript | 1874 | 待确认 | 该工具可以将写作平台（语雀/飞书/Notion/FlowUs）的内容，发布到博客平台（Hexo/Vitepress/Confluence/WordPress）等。 | 279 |
| 微信群聊的永久二维码 | [xxnuo/serverless-qrcode-hub](https://github.com/xxnuo/serverless-qrcode-hub) | 其他 | JavaScript | 1873 | 待确认 | 微信群聊的二维码频繁变动，这个工具可以生成永久二维码，基于 Cloudflare Workers 和 KV 存储。 | 342 |
| youdaonote-pull | [DeppWang/youdaonote-pull](https://github.com/DeppWang/youdaonote-pull) | 其他 | Python | 1872 | 待确认 | 有道云笔记不能导出笔记，迁移笔记很麻烦。此脚本可将所有笔记下载到本地。 | 112 |
| Lyrebird | [lyrebird-voice-changer/lyrebird](https://github.com/lyrebird-voice-changer/lyrebird) | 其他 | Python | 1850 | 待确认 | Linux 平台的一个变声器软件，可以把你的声音变成男声、女声、播音员等等。（已归档） | 228 |
| wg-access-server | [Place1/wg-access-server](https://github.com/Place1/wg-access-server) | 其他 | TypeScript | 1845 | 待确认 | 一套 WireGuard 解决方案，为它提供一个方便的 Web 管理界面。 | 183 |
| AI 洞察日报 | [justlovemaki/CloudFlare-AI-Insight-Daily](https://github.com/justlovemaki/CloudFlare-AI-Insight-Daily) | 其他 | JavaScript | 1838 | 待确认 | 通过 Cloudflare Workers 抓取指定数据源，生成每日精选的 AI 日报，效果预览。 | 352 |
| APIPark | [APIParkLab/APIPark](https://github.com/APIParkLab/APIPark) | 其他 | TypeScript | 1826 | 待确认 | 开源的一站式 AI 网关，搭建企业自己的 AI 开放平台，方便同时接入多种模型，进行 API 调用。 | 324 |
| Weather as Landscape | [lds133/weather_landscape](https://github.com/lds133/weather_landscape) | 其他 | Python | 1826 | 待确认 | 一个很有创意的项目，将天气预报变成一幅画 | 319 |
| nomulus | [google/nomulus](https://github.com/google/nomulus) | 其他 | Java | 1823 | 待确认 | 谷歌开源自家的顶级域名注册管理系统，也就是 https://registry.google 背后的系统。如果你是域名注册商，可能用得到这个东西。 | 7 |
| Spring Startup Ananlyzer | [linyimin0812/spring-startup-analyzer](https://github.com/linyimin0812/spring-startup-analyzer) | 其他 | Java | 1821 | 待确认 | Spring 性能分析工具，收集启动过程数据，生成交互式分析报告。 | 263 |
| Figwright | [awdr74100/figwright](https://github.com/awdr74100/figwright) | 其他 | TypeScript | 1818 | 否 | 一个 MCP 服务器，让 Claude Code、Cursor、Codex 等 AI 代理直接操作 Figma，能读设计稿也能画设计稿。 | 406 |
| Paper Burner X | [Feather-2/Burner-X](https://github.com/Feather-2/Burner-X) | 其他 | JavaScript | 1812 | 待确认 | 一个开源的 Web 服务，使用 AI 处理文献，提供文档翻译、智能对话、高效阅读。（已迁移至 Feather-2/Burner-X） | 372 |
| GWS | [lxzan/gws](https://github.com/lxzan/gws) | 其他 | Go | 1812 | 否 | 一个开源的高性能 WebSocket 实现，包括服务器和客户端，用 Go 语言编写。 | 278 |
| Orange | [naaive/orange](https://github.com/naaive/orange) | 其他 | Rust | 1798 | 待确认 | 一个开源的跨平台文件搜索软件，用于搜索本机文件，简单好用。 | 198 |
| AI 红包封面 | [all-in-aigc/aicover](https://github.com/all-in-aigc/aicover) | 其他 | TypeScript | 1793 | 待确认 | 输入提示词，一键生成精美的 AI 红包封面图，上传到微信红包封面开放平台，试用 Demo。 | 289 |
| PikaScript | [pikasTech/PikaPython](https://github.com/pikasTech/PikaPython) | 其他 | C | 1772 | 待确认 | 这个项目用来为单片机提供 Python 支持，让你可以通过 Python 脚本操作单片机。（已迁移至 pikasTech/PikaPython） | 176 |
| BetterCapture | [jsattler/BetterCapture](https://github.com/jsattler/BetterCapture) | 其他 | Swift | 1771 | 待确认 | 开源的 Mac 录屏软件。 | 385 |
| ts-rust | [pingdotgg/ts-rust](https://github.com/pingdotgg/ts-rust) | 其他 | Rust | 1750 | 待确认 | 网友使用 AI 实现的 Rust 语言写的 TypeScript 编译器，据说100%兼容官方编译器。 | 415 |
| zenfeed | [glidea/zenfeed](https://github.com/glidea/zenfeed) | 其他 | Go | 1720 | 待确认 | 智能信息助手，对于关注的新闻或话题，使用 AI 自动收集、筛选出要看的文章，并总结内容。 | 352 |
| WeClaw | [fastclaw-ai/weclaw](https://github.com/fastclaw-ai/weclaw) | 其他 | Go | 1712 | 待确认 | Connect to any agents with WeChat ClawBot. | 390 |
| vRain | [shanleiguang/vRain](https://github.com/shanleiguang/vRain) | 其他 | Perl | 1710 | 待确认 | 制作中文古籍直排刻本的工具，使用 Perl 语言编写。 | 358 |
| Screen Sharing Application | [tonghohin/screen-sharing](https://github.com/tonghohin/screen-sharing) | 其他 | TypeScript | 1695 | 待确认 | 一个开源的 Next.js 应用，通过点对点通信，实时分享你的屏幕。它会生成一个房间码，其他人访问这个房间，就能看到你的屏幕。 | 340 |
| Go-WXPush | [hezhizheng/go-wxpush](https://github.com/hezhizheng/go-wxpush) | 其他 | Go | 1677 | 待确认 | Go 语言开发的微信消息推送服务，提供了一个简单的 API 消息推送接口。代码开源，每天10万次推送额度，个人用不完。 | 378 |
| email-verifier | [AfterShip/email-verifier](https://github.com/AfterShip/email-verifier) | 其他 | Go | 1676 | 待确认 | Go 语言写的 Email 地址检验库，判断是不是假地址。判断原理参见这篇文章。 | 140 |
| JSONCrush | [KilledByAPixel/JSONCrush](https://github.com/KilledByAPixel/JSONCrush) | 其他 | JavaScript | 1664 | 待确认 | 一个 JSON 数据的压缩工具，可以把压缩后的 JSON 数据附加在 URL 上面。 | 89 |
| flamebearer | [mourner/flamebearer](https://github.com/mourner/flamebearer) | 其他 | JavaScript | 1664 | 待确认 | Node 应用的火焰图生成工具，用于性能分析。（已迁移至 mourner/flamebearer） | 1 |
| IOE | [zhtyyx/ioe](https://github.com/zhtyyx/ioe) | 其他 | Python | 1659 | 待确认 | 一个开源的库存管理系统，使用 Python 语言。 | 344 |
| Davia | [davialabs/davia](https://github.com/davialabs/davia) | 其他 | TypeScript | 1654 | 待确认 | 这个开源工具使用 AI 将代码库变成一份可视化文档。（已归档） | 373 |
| SmartExcel.cc | [weijunext/smart-excel-ai](https://github.com/weijunext/smart-excel-ai) | 其他 | TypeScript | 1653 | 待确认 | 一个开源的 SaaS 程序示例，演示登录和支付功能的实现。 | 287 |
| 蚁阅 | [anyant/rssant](https://github.com/anyant/rssant) | 其他 | Python | 1652 | 待确认 | 开源的 Web 端 RSS 阅读器，基于 Python。 | 94 |
| Marsview | [JackySoft/marsview](https://github.com/JackySoft/marsview) | 其他 | TypeScript | 1651 | 待确认 | 一款面向后台的低代码可视化搭建平台，快速搭建中后台管理系统。 | 315 |
| GPU Hot | [psalias2006/gpu-hot](https://github.com/psalias2006/gpu-hot) | 其他 | JavaScript | 1650 | 待确认 | 一个本地程序，Web 界面的 Nvidia GPU 实时面板。 | 369 |
| FeatureProbe | [FeatureProbe/FeatureProbe](https://github.com/FeatureProbe/FeatureProbe) | 其他 | TypeScript | 1635 | 待确认 | 一个开源的软件功能（feature）管理平台，支持灰度放量、AB 实验、实时配置变更等操作。 | 248 |
| Tirreno | [tirrenotechnologies/tirreno](https://github.com/tirrenotechnologies/tirreno) | 其他 | PHP | 1610 | 待确认 | 开源的访问者分析系统，基于 PHP。 | 345 |
| Sosumi | [popey/sosumi-snap](https://github.com/popey/sosumi-snap) | 其他 | Python | 1607 | 待确认 | 一个 Linux 系统的 Snap 包文件，可以在 Linux 系统运行 macOS。（已归档） | 144 |
| gpt-image2-ppt-skills | [JuneYaooo/gpt-image2-ppt-skills](https://github.com/JuneYaooo/gpt-image2-ppt-skills) | 其他 | Python | 1568 | 待确认 | 一个使用 GPT Images 2 模型（需要 API Key）生成 PPT 的 Skill，提供10套幻灯片模板。 | 395 |
| SirTunnel | [anderspitman/SirTunnel](https://github.com/anderspitman/SirTunnel) | 其他 | Python | 1565 | 待确认 | 一个开源软件，只需要50行代码，就能建立一条隧道，将你的内网电脑可以被公网访问，这里有一篇教程。 | 290 |
| mobiledoc-kit | [bustle/mobiledoc-kit](https://github.com/bustle/mobiledoc-kit) | 其他 | JavaScript | 1562 | 待确认 | mobiledoc 是一种数据格式，用于所见即所得编辑器的底层数据。mobiledoc-kit 是这种数据格式的开发工具，开发者可以基于这套工具方便地做出编辑器。 | 21 |
| Neovate | [neovateai/neovate-code](https://github.com/neovateai/neovate-code) | 其他 | TypeScript | 1559 | 待确认 | 基于终端的智能编码助手（Code Agent），可以看作是开源的 Claude Code。 | 367 |
| RsyncUI | [rsyncOSX/RsyncUI](https://github.com/rsyncOSX/RsyncUI) | 其他 | Swift | 1526 | 否 | 一个开源的 Mac 应用，提供 rsync 的图形界面，用于跟远程服务器传输文件。 | 351 |
| CertMate | [fabriziosalmi/certmate](https://github.com/fabriziosalmi/certmate) | 其他 | Python | 1522 | 待确认 | 一个自搭建的 SSL 证书管理系统，可以自动申请证书，支持多家云服务商。 | 408 |
| morec | [Mayandev/morec](https://github.com/Mayandev/morec) | 其他 | Dart | 1515 | 待确认 | 一个 Flutter 制作的电影 App，用于学习 Flutter。（已归档） | 51 |
| FlowVision | [netdcy/FlowVision](https://github.com/netdcy/FlowVision) | 其他 | Swift | 1507 | 待确认 | macOS 的瀑布式图像浏览器。 | 420 |
| ssh-mitm | [ssh-mitm/ssh-mitm](https://github.com/ssh-mitm/ssh-mitm) | 其他 | Python | 1484 | 否 | 一个 SSH 中间人服务器，拦截所有 SSH 操作。可以用作“蜜罐”，攻击者自以为登陆了真实服务器，从而让系统记录下他的操作。 | 143 |
| aind | [aind-containers/aind](https://github.com/aind-containers/aind) | 其他 | Shell | 1482 | 否 | 一个装在 Docker 容器里面的安卓模拟器。（已归档） | 103 |
| Oleafly | [Oleafly/Oleafly](https://github.com/Oleafly/Oleafly) | 其他 | TypeScript | 1481 | 待确认 | 开源的科研写作编辑器，支持 LaTeX、Typst 和 Markdown，不用单独安装 TeX 发行版。 | 417 |
| XMSLEEP | [Tosencen/XMSLEEP](https://github.com/Tosencen/XMSLEEP) | 其他 | Kotlin | 1468 | 待确认 | 开源的安卓白噪音应用。 | 373 |
| 诺基亚短信图片生成器 | [dcalsky/zzkia](https://github.com/dcalsky/zzkia) | 其他 | JavaScript | 1457 | 待确认 | 这个工具可以生成老式诺基亚手机的短信图片。 | 82 |
| TQUIC | [Tencent/tquic](https://github.com/Tencent/tquic) | 其他 | Rust | 1457 | 待确认 | 腾讯对 QUIC 协议的实现，新开源的 QUIC 库，参考介绍文章。 | 280 |
| portabletext | [portabletext/portabletext](https://github.com/portabletext/portabletext) | 其他 | 未知 | 1456 | 待确认 | 一种将 HTML 转成 JSON 格式的规范标准。 | 39 |
| 嘎 RSS! | [zhaoolee/garss](https://github.com/zhaoolee/garss) | 其他 | TypeScript | 1445 | 待确认 | 使用免费的 GitHub Actions，定时抓取一系列 RSS 源，生成一个页面，还支持邮件通知。 | 148 |
| ytdl-webserver | [Algram/ytdl-webserver](https://github.com/Algram/ytdl-webserver) | 其他 | JavaScript | 1444 | 待确认 | 搭建 Web 服务下载 Youtube 视频的工具。 | 25 |
| Penumbra | [nealmckee/penumbra](https://github.com/nealmckee/penumbra) | 其他 | Julia | 1429 | 待确认 | 一种配色方案，有明暗两个主题。据说是通过数学计算得到的、最有利于感知的配色方案。 | 284 |
| git-rewrite-commits | [f/git-rewrite-commits](https://github.com/f/git-rewrite-commits) | 其他 | TypeScript | 1419 | 待确认 | 这个工具使用 AI 改写以前的 git 提交信息，让其变得更准确详细。 | 376 |
| SuperHTML | [kristoff-it/superhtml](https://github.com/kristoff-it/superhtml) | 其他 | Zig | 1418 | 否 | 一个 HTML 的 LSP 实现（语言服务器协议），可以在代码编辑器（比如 VS Code 和 Vim）实时检测 HTML 代码是否正确，参见教程。 | 318 |
| WIMOOR | [wimoor-erp/wimoor](https://github.com/wimoor-erp/wimoor) | 其他 | Java | 1406 | 待确认 | 一个开源的跨境电商 ERP 管理系统，用来商品管理、订单处理、物流运输、财务结算等。 | 358 |
| JSCity | [aserg-ufmg/JSCity](https://github.com/aserg-ufmg/JSCity) | 其他 | JavaScript | 1402 | 待确认 | 该工具可以将 JS 项目的源代码显示为一座城市。还有一个类似的项目，专用于 Go 语言。 | 33 |
| Word GPT Plus | [Kuingsmile/word-GPT-Plus](https://github.com/Kuingsmile/word-GPT-Plus) | 其他 | TypeScript | 1392 | 待确认 | Microsoft Word 的插件，集成了 ChatGPT，用来生成、修改文本。 | 252 |
| 文颜 MCP Server | [caol64/wenyan-mcp](https://github.com/caol64/wenyan-mcp) | 其他 | JavaScript | 1380 | 待确认 | AI 模型接入这个 MCP，就可以将排版好的内容，自动发布到微信公众号，参见介绍文章。 | 352 |
| MoePush | [beilunyang/moepush](https://github.com/beilunyang/moepush) | 其他 | TypeScript | 1371 | 待确认 | 基于 NextJS + Cloudflare 的消息推送服务, 支持钉钉、企业微信、Telegram 等多种渠道。 | 339 |
| darkhttpd | [emikulic/darkhttpd](https://github.com/emikulic/darkhttpd) | 其他 | C | 1367 | 否 | C 语言编写的单文件 Web 服务器，无需安装，只要编译一下就能使用，可以替代`python -m http.server`。 | 155 |
| 中国节假日 | [vsme/chinese-days](https://github.com/vsme/chinese-days) | 其他 | TypeScript | 1350 | 待确认 | 这个仓库提供一系列函数，方便你查询中国节假日、节气等等，每日通过 Action 自动更新数据，支持 iCal 日历订阅。 另有一个类似的项目，提供中国节假日的 JSON 文件。 | 372 |
| Landing page boilerplate | [weijunext/landing-page-boilerplate](https://github.com/weijunext/landing-page-boilerplate) | 其他 | TypeScript | 1345 | 待确认 | 开源的项目落地页模板，参见介绍文章。 | 296 |
| whenwords | [dbreunig/whenwords](https://github.com/dbreunig/whenwords) | 其他 | 未知 | 1343 | 待确认 | 本周，GitHub 出现了一个奇特的库，没有一行代码，只有一个接口文档。 用户需要自己将接口文档输入大模型，并指定编程语言，生成相应的库代码再使用。 以后会不会都是这样，软件... | 381 |
| Citadel | [everydaythingssoftware/citadel](https://github.com/everydaythingssoftware/citadel) | 其他 | Rust | 1341 | 待确认 | 个人电子书的管理系统，可以代替 Calibre。（已迁移至 everydaythingssoftware/citadel） | 312 |
| Satteri | [bruits/satteri](https://github.com/bruits/satteri) | 其他 | Rust | 1334 | 待确认 | 一个 JS 的 Markdown 引擎，使用 Rust 语言开发，可以快速把 Markdown 语法转为 HTML，提供众多插件。 | 405 |
| ApeRAG | [apecloud/ApeRAG](https://github.com/apecloud/ApeRAG) | 其他 | Python | 1332 | 待确认 | 开源的 RAG（检索增强生成）平台，将图谱 RAG、向量搜索和全文搜索与 AI 代理相结合。 | 364 |
| sgrep | [arunsupe/semantic-grep](https://github.com/arunsupe/semantic-grep) | 其他 | Go | 1329 | 待确认 | grep 的替代品，返回语义搜索的结果。 | 420 |
| 蚂蚁搬家工具 | [ant-move/Antmove](https://github.com/ant-move/Antmove) | 其他 | JavaScript | 1322 | 待确认 | 小程序跨平台开发工具。一键实现微信小程序项目到支付宝小程序的迁徙，不再为重复开发而烦恼。 | 73 |
| Repo Visualizer | [githubocto/repo-visualizer](https://github.com/githubocto/repo-visualizer) | 其他 | JavaScript | 1321 | 待确认 | GitHub 官方推出的一个代码库可视化工具，通过 GitHub Actions 生成 SVG 文件，代表整个代码库，空心圆表示目录，实心圆表示文件，圆的大小代表了文件的大小...（已归档） | 213 |
| Jam | [jam-systems/jam](https://github.com/jam-systems/jam) | 其他 | JavaScript | 1314 | 待确认 | 这个开源软件可以搭建语音聊天室，供多人（最高达几千人）一起实时聊天，类似于 Clubhouse。 | 186 |
| PicLite | [amiaoapp/PicLite](https://github.com/amiaoapp/PicLite) | 其他 | TypeScript | 1306 | 待确认 | 跨平台的图片压缩工具，支持本地文件夹监控、图片格式转换、批量压缩、添加水印、上传图床等功能。 | 410 |
| Slashbase | [slashbase/slashbaseide](https://github.com/slashbase/slashbaseide) | 其他 | TypeScript | 1300 | 否 | 一个基于浏览器的数据库操作 IDE，有点类似 PHPMyAdmin，但使用 Go 语言编写，并且支持 PostgreSQL 和 MongoDB。（已归档；已迁移至 slashbase/slashbaseide） | 265 |
| Twocast | [panyanyany/Twocast](https://github.com/panyanyany/Twocast) | 其他 | TypeScript | 1293 | 待确认 | 真人 AI 播客生成器，一键生成 3~5 分钟播客，支持多语言、多音色，免费开源。 | 354 |
| sqlite-gui | [little-brother/sqlite-gui](https://github.com/little-brother/sqlite-gui) | 其他 | C | 1249 | 待确认 | 一个 Windows 系统的轻量级 SQLite 编辑器。 | 258 |
| WebSocket DevTools | [law-chain-hot/websocket-devtools](https://github.com/law-chain-hot/websocket-devtools) | 其他 | JavaScript | 1204 | 待确认 | Chrome 开源插件，专门用于 WebSocket 调试，提供监控、拦截、模拟、收藏等功能。 | 359 |
| Whaler | [P3GLEG/Whaler](https://github.com/P3GLEG/Whaler) | 其他 | Go | 1199 | 否 | 该软件可以从 Docker image 逆向还原出 Dockerfile。 | 34 |
| hash-wasm | [Daninet/hash-wasm](https://github.com/Daninet/hash-wasm) | 其他 | TypeScript | 1181 | 待确认 | 一个轻量级的哈希函数库，提供了二十几种常见的哈希算法，比如 MD5 和 SHA-1，以及更安全的 BLAKE3。 | 310 |
| caffeine | [rehacktive/caffeine](https://github.com/rehacktive/caffeine) | 其他 | Go | 1169 | 否 | 一个极小化的 JSON 服务器，可以在本地快速起一个服务，提供 JSON 数据的 RESTful API。 | 187 |
| Screenshot Beautifier | [CH563/shot-easy-website](https://github.com/CH563/shot-easy-website) | 其他 | JavaScript | 1168 | 待确认 | 开源的页面截图美化工具，试用 Demo。 | 286、303 |
| Foxel | [DrizzleTime/Foxel](https://github.com/DrizzleTime/Foxel) | 其他 | Python | 1168 | 待确认 | 开源的私有云盘，支持 AI 语义搜索。 | 364 |
| KafkaCenter | [xaecbd/KCenter](https://github.com/xaecbd/KCenter) | 其他 | Java | 1158 | 待确认 | 一站式的 Kafka 集群管理和维护平台，代码开源，完善的权限设计，使用方便，无需精通 Kafka 就能管理集群。（已迁移至 xaecbd/KCenter） | 101 |
| Smart Mermaid | [liujuntao123/smart-mermaid](https://github.com/liujuntao123/smart-mermaid) | 其他 | JavaScript | 1151 | 待确认 | 将文本转为 Mermaid 格式的可视化图表，省去手动编写 Mermaid 代码。 | 350 |
| fastscan | [pyloque/fastscan](https://github.com/pyloque/fastscan) | 其他 | JavaScript | 1145 | 待确认 | JS 的敏感词过滤库，基于 ahocorasick 字符串匹配算法，浏览器和服务端都可以使用。 | 31 |
| color4bg.js | [winterx/color4bg.js](https://github.com/winterx/color4bg.js) | 其他 | JavaScript | 1126 | 待确认 | 生成动态、抽象的背景图的工具。 | 308 |
| 澜姿 | [wzc520pyfm/gen-ai-pose-image](https://github.com/wzc520pyfm/gen-ai-pose-image) | 其他 | JavaScript | 1126 | 待确认 | 这个开源工具提供一套可以微调的人体姿态/服装/表情模板，供 AI 模型套用到图片上面。 | 418 |
| Pichome | [zyx0814/FilePress](https://github.com/zyx0814/FilePress) | 其他 | PHP | 1124 | 待确认 | 一款开源网盘程序，使用 PHP 开发。（已迁移至 zyx0814/FilePress） | 299 |
| QuickDraw | [vietnh1009/QuickDraw](https://github.com/vietnh1009/QuickDraw) | 其他 | Python | 1101 | 待确认 | 谷歌 QuickDraw 功能的开源实现，可以识别随手画出的图形。（已迁移至 vietnh1009/QuickDraw） | 53 |
| Midnight Commander | [MidnightCommander/mc](https://github.com/MidnightCommander/mc) | 其他 | C | 1095 | 待确认 | 基于终端的文件管理器，支持 Linux 和 Mac。 另有一个类似的终端文件管理器 Yazi。 | 367 |
| Mycelite | [mycelial/mycelite](https://github.com/mycelial/mycelite) | 其他 | Rust | 1092 | 待确认 | 一个 SQLite 扩展，用来从一个 SQLite 实例同步到另一个，适合从本地向服务端同步数据。 | 274 |
| steganography | [7thSamurai/steganography](https://github.com/7thSamurai/steganography) | 其他 | C++ | 1089 | 待确认 | C++ 写的图像加密命令，可以把一个 zip 压缩包嵌入 PNG 图像，完全看不出异样。 | 238 |
| 巡云轻论坛系统 | [diyhi/bbs](https://github.com/diyhi/bbs) | 其他 | Java | 1087 | 待确认 | Java + MySQL 开发的一个论坛程序，自适应手机端和电脑端，界面简洁，功能完整。 | 67 |
| 宝宝字帖 | [jaywcjlove/copybook-generator](https://github.com/jaywcjlove/copybook-generator) | 其他 | Swift | 1058 | 待确认 | 一个开源的 Mac 应用，用来生成字帖，练习书写。 | 307 |
| text2video | [bravekingzhang/text2video](https://github.com/bravekingzhang/text2video) | 其他 | Python | 1049 | 待确认 | 一个开源的文本转图文视频的软件。 | 295 |
| jabcode | [jabcode/jabcode](https://github.com/jabcode/jabcode) | 其他 | C | 1038 | 待确认 | JAB 码是彩色二维码方案，可以比黑白二维码写入多得多的信息。 | 37 |
| TorrentNet | [lmatteis/torrent-net](https://github.com/lmatteis/torrent-net) | 其他 | C | 1033 | 否 | 这个工具是 BT 下载的种子文件（torrent）的本地搜索引擎。它的最大特点是不用下载整个索引数据库，就可以实现搜索。 | 166 |
| vs | [anvaka/vs](https://github.com/anvaka/vs) | 其他 | JavaScript | 1005 | 待确认 | 输入一个产品的名字，该工具会根据谷歌的自动搜索提示，生成一张图，上面是经常与该产品进行对比的其他产品。 | 38 |
| DeepDiagram AI | [LingyiChen-AI/DeepDiagram](https://github.com/LingyiChen-AI/DeepDiagram) | 其他 | TypeScript | 1001 | 待确认 | 开源的 AI 应用，用自然语言驱动内置的 mermaid、echarts、mindmap、Draw.io 等绘图工具生成图表。（已迁移至 LingyiChen-AI/DeepDiagram） | 380 |
| Bash-web-server | [dzove855/Bash-web-server](https://github.com/dzove855/Bash-web-server) | 其他 | Shell | 995 | 否 | 一个用 Bash 写的 Web 服务器，只有100多行代码，很好懂，可以作为 Bash 学习材料。 | 195 |
| OpenDerisk | [derisk-ai/OpenDerisk](https://github.com/derisk-ai/OpenDerisk) | 其他 | Python | 986 | 待确认 | 开源的 AI 运维助手，对线上系统提供 AI管家，与真人协同处理运维问题。 | 350 |
| Claude-Ally-Health | [huifer/WellAlly-health](https://github.com/huifer/WellAlly-health) | 其他 | Shell | 984 | 待确认 | 一个基于 Claude Code 的个人医疗数据中心，定义了一组自己的命令和技能，用 AI 分析个人医疗数据（体检报告、影像片子、处方单、出院小结）。（已迁移至 huifer/WellAlly-health） | 380 |
| Chirp | [solst-ice/chirp](https://github.com/solst-ice/chirp) | 其他 | TypeScript | 981 | 待确认 | 通过声音（喇叭和麦克风），发送和接收数据的一个开源工具。 | 406 |
| YYEVA | [yylive/YYEVA](https://github.com/yylive/YYEVA) | 其他 | JavaScript | 975 | 否 | YY 直播的动画效果方案，涉及 iOS、安卓和 Web，包括 After Effects 插件和其他工具，可以先看仓库里面的系列介绍文章。 | 217 |
| Voxt | [hehehai/VoxtMini](https://github.com/hehehai/VoxtMini) | 其他 | Go | 967 | 待确认 | macOS 应用，用于语音转文本、语音的实时翻译。（已迁移至 hehehai/VoxtMini） | 387 |
| WatchAlert | [opsre/WatchAlert](https://github.com/opsre/WatchAlert) | 其他 | Go | 963 | 待确认 | 开源的轻量级监控告警系统，基于 Go + React。 | 328 |
| netgraph | [ga0/netgraph](https://github.com/ga0/netgraph) | 其他 | Go | 956 | 待确认 | 一个 Go 语言写的 HTTP 抓包分析器，带有 Web 界面。 | 97 |
| Message Nest | [engigu/Message-Push-Nest](https://github.com/engigu/Message-Push-Nest) | 其他 | Go | 949 | 待确认 | 开源的消息推送平台，整合邮件、钉钉、企业微信等多种通知方式。 | 288 |
| ts-blank-space | [bloomberg/ts-blank-space](https://github.com/bloomberg/ts-blank-space) | 其他 | TypeScript | 944 | 待确认 | 一个从 TypeScript 脚本剥离类型代码的工具，也就是将 TS 脚本转成 JS 脚本，但是不进行类型检查。 | 346 |
| Universal DB MCP | [Anarkh-Lee/universal-db-mcp](https://github.com/Anarkh-Lee/universal-db-mcp) | 其他 | TypeScript | 941 | 否 | 一个 MCP 服务器，可以让 AI 连接17种数据库。 另有一个 Excalidraw MCP，可以通过 AI 用自然语言来生成手绘风格图表。 | 385 |
| We0 | [we0-dev/we0](https://github.com/we0-dev/we0) | 其他 | TypeScript | 923 | 待确认 | 开源的 AI 代码生成方案，对标Cursor。 | 337、342 |
| PianoPlayer | [marcomusy/pianoplayer](https://github.com/marcomusy/pianoplayer) | 其他 | Python | 920 | 待确认 | 一个 Windows 软件，可以根据曲谱生成弹奏手势的 3D 动画。 | 185 |
| Qwerty Learner VSCode | [RealKai42/qwerty-learner-vscode](https://github.com/RealKai42/qwerty-learner-vscode) | 其他 | TypeScript | 908 | 待确认 | VS Code 编辑器的插件，内置了各种英语单词的词库，供用户做打字练习，加强对单词的记忆。（已迁移至 RealKai42/qwerty-learner-vscode） | 147 |
| Sentinel | [suzuran0y/CCTV-Smartphone-AI-Monitoring](https://github.com/suzuran0y/CCTV-Smartphone-AI-Monitoring) | 其他 | Python | 894 | 待确认 | 将安卓手机转化为网络摄像头，实现实时监控和图像采集。 | 388 |
| inWind Landing Page | [huglemon/inwind-landing-page](https://github.com/huglemon/inwind-landing-page) | 其他 | JavaScript | 890 | 待确认 | 一个开源的落地页模板，适合作为产品主页。 | 307 |
| TaskbarLyrics | [ANYNC/TaskbarLyrics](https://github.com/ANYNC/TaskbarLyrics) | 其他 | C# | 889 | 待确认 | Windows 任务栏实时显示歌词，支持国内主要音乐服务。 | 416 |
| Deprank | [codemix/deprank](https://github.com/codemix/deprank) | 其他 | TypeScript | 889 | 待确认 | 一个 JS 工具，按照重要性对本项目的所有脚本进行排序。原理是计算依赖关系，被依赖最多的脚本最重要。 | 239 |
| DanKS | [Calix-L/DanKS](https://github.com/Calix-L/DanKS) | 其他 | Python | 886 | 待确认 | 金山软件 AI Product Center 发布的一个开源的掼蛋游戏智能体，可以用来玩掼蛋。 | 411 |
| JSCPP | [felixhao28/JSCPP](https://github.com/felixhao28/JSCPP) | 其他 | TypeScript | 886 | 待确认 | 有人用 JS 写了一个 C++ 的解释器，可以在 Node 或浏览器直接运行 C++ 代码。 | 22 |
| Probly | [PragmaticMachineLearning/probly](https://github.com/PragmaticMachineLearning/probly) | 其他 | TypeScript | 884 | 待确认 | 一个基于 AI 的电子表格软件，可以在浏览器中对表格运行 Python 代码。 | 340 |
| WireGuard Easy | [WeeJeWel/wg-easy](https://github.com/WeeJeWel/wg-easy) | 其他 | 未知 | 871 | 待确认 | Linux 的 WireGuard 安装工具，并且提供 Web UI 的管理界面。（已归档） | 162 |
| xfrpc | [liudf0716/xfrpc](https://github.com/liudf0716/xfrpc) | 其他 | C | 865 | 待确认 | frp 项目的 C 语言客户端，主要用于基于 Openwrt 的路由器上，进行内网穿透。 | 205、231 |
| wukong-minimap | [jaskang/wukong-minimap](https://github.com/jaskang/wukong-minimap) | 其他 | C++ | 828 | 待确认 | 游戏《黑神话：悟空》没有提供地图，这个开源工具在游戏的左上角加上实时地图。 | 344 |
| HowToCook-MCP Server | [worryzyy/HowToCook-mcp](https://github.com/worryzyy/HowToCook-mcp) | 其他 | TypeScript | 826 | 否 | 一个 MCP 服务器，提供中文菜谱、餐食规划。 | 346 |
| V2EX APP | [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | 其他 | TypeScript | 814 | 否 | V2ex 论坛的第三方客户端，支持 iOS 和安卓。 | 237 |
| Green Wall | [Codennnn/Green-Wall](https://github.com/Codennnn/Green-Wall) | 其他 | TypeScript | 812 | 待确认 | 生成你的 GitHub 年度报告。 | 379 |
| Flare Stack Blog | [du2333/flare-stack-blog](https://github.com/du2333/flare-stack-blog) | 其他 | TypeScript | 804 | 待确认 | 一个基于 Cloudflare Worker 的博客系统，集成 D1、R2、KV、Workflow 等服务。 | 390 |
| Perspec | [ad-si/Perspec](https://github.com/ad-si/Perspec) | 其他 | Haskell | 802 | 待确认 | 这个软件可以将照片里面透视变形的物体自动拉正。（已迁移至 ad-si/Perspec） | 194 |
| Album AI | [gcui-art/album-ai](https://github.com/gcui-art/album-ai) | 其他 | TypeScript | 794 | 待确认 | 一个开源工具，将你的图片输入 AI，通过聊天来检索，相当于 AI 整理相册。 | 310 |
| gocron | [gocronx-team/gocron](https://github.com/gocronx-team/gocron) | 其他 | Go | 784 | 待确认 | Linux 的定时任务管理系统，使用 Go 语言开发，自带 Web 界面，用于替代原生的 crontab。 | 373 |
| 白虎面板 | [engigu/baihu-panel](https://github.com/engigu/baihu-panel) | 其他 | Go | 779 | 否 | 轻量级的服务器定时任务管理系统，适合低配置的服务器。 | 380 |
| Color Diffusion | [ErwannMillon/Color-diffusion](https://github.com/ErwannMillon/Color-diffusion) | 其他 | Python | 765 | 待确认 | 一个开源的 Python 程序，使用 Diffusion 模式对黑白照片上色。 | 328 |
| deno_python | [denosaurs/deno_python](https://github.com/denosaurs/deno_python) | 其他 | TypeScript | 758 | 待确认 | 这个模块为 Deno 集成了 Python 支持，使得开发者可以在 JS 代码里面，加入并执行 Python 代码。 | 317 |
| Everything AI Chat | [MaskerPRC/everything-ai-chat](https://github.com/MaskerPRC/everything-ai-chat) | 其他 | JavaScript | 740 | 待确认 | Windows 文件搜索工具 Everything 的 AI 搜索客户端。 | 359 |
| pygmy | [amitt001/pygmy](https://github.com/amitt001/pygmy) | 其他 | Python | 728 | 否 | Python 语言写的短网址服务，前后端代码都包括。 | 19 |
| WeChatBot | [corespeed-io/wechatbot](https://github.com/corespeed-io/wechatbot) | 其他 | TypeScript | 728 | 待确认 | 微信 iLink Bot SDK for OpenClaw/AI Agent | 390 |
| hub-mirror-action | [Yikun/hub-mirror-action](https://github.com/Yikun/hub-mirror-action) | 其他 | Python | 713 | 待确认 | 一个 GitHub Action，用于在 GitHub 和 Gitee 之间同步代码。 | 130 |
| TGSCAN | [tgscan/tgscan](https://github.com/tgscan/tgscan) | 其他 | Java | 709 | 待确认 | 开源的 Telegram 搜索引擎。（已迁移至 tgscan/tgscan） | 262 |
| json-parser | [Barenboim/json-parser](https://github.com/Barenboim/json-parser) | 其他 | C | 698 | 待确认 | 网友用 C 语言实现的 JSON 解析器，符合规范，性能好。 | 249 |
| hackernews-daily | [headllines/hackernews-daily](https://github.com/headllines/hackernews-daily) | 其他 | JavaScript | 697 | 待确认 | 订阅 Hacker News 每日排名最高的10条新闻。具体方法是，通过 GitHub Actions 定时执行脚本，获取帖子，记录到了项目的 issue 里，用户通过 wa... | 123 |
| BabelDuck | [Orenoid/BabelDuck](https://github.com/Orenoid/BabelDuck) | 其他 | TypeScript | 696 | 待确认 | 基于 AI 的口语对话练习应用。 | 329 |
| tauthon | [naftaliharris/tauthon](https://github.com/naftaliharris/tauthon) | 其他 | C | 695 | 待确认 | 官方不再维护 Python 2 后，民间开始接手。有人做了一个项目，专门将 Python 3 的新功能，移植到 Python 2。 | 104 |
| mandodb | [chenjiandongx/mandodb](https://github.com/chenjiandongx/mandodb) | 其他 | Go | 694 | 否 | 一个示例项目，作者介绍如何从零开始实现一个小型的时序数据库（TSDB），也就是专门用于时间序列的数据库。 | 170 |
| dbxfs | [rianhunter/dbxfs](https://github.com/rianhunter/dbxfs) | 其他 | 未知 | 689 | 待确认 | dbxfs 允许用户将 Dropbox 目录挂载到本地文件系统。（已归档） | 27 |
| githuber-md | [terrylinooo/githuber-md](https://github.com/terrylinooo/githuber-md) | 其他 | PHP | 688 | 待确认 | WordPress 的 Markdown 编辑器插件。 | 90 |
| Newcar | [dromara/newcar](https://github.com/dromara/newcar) | 其他 | 未知 | 686 | 待确认 | 一个 JS 语言的前端动画引擎，基于 Skia 的WebAssembly 版本，在 Canvas 画布上生成动画。（已归档） | 297 |
| V2exOS | [isaced/V2exOS](https://github.com/isaced/V2exOS) | 其他 | Swift | 681 | 待确认 | 一个用 SwiftUI 编写的 V2ex macOS 客户端。 | 225 |
| Lexe | [Ray-D-Song/lexe](https://github.com/Ray-D-Song/lexe) | 其他 | Rust | 681 | 待确认 | Node.js 应用打包成单个可执行文件，基于轻量级 JS 运行时 LLRT，打包体积小。 | 345 |
| vYinn | [shanleiguang/vYinn](https://github.com/shanleiguang/vYinn) | 其他 | Perl | 675 | 待确认 | 古籍印章图案的制作工具。 | 361 |
| TurboOCR | [arcships/light-ocr](https://github.com/arcships/light-ocr) | 其他 | C++ | 673 | 待确认 | 使用 GPU 进行高速文字识别（OCR）的工具。 另有一个纯本地的文字识别库 light-ocr，提供 JS/C++ API。 | 404 |
| ITraffic-monitor-for-mac | [foamzou/ITraffic-monitor-for-mac](https://github.com/foamzou/ITraffic-monitor-for-mac) | 其他 | Swift | 672 | 待确认 | 实时显示 macOS 每个进程的网络速率，适配明暗两个主题。 | 219 |
| 证件照小程序 | [liuxiaojun666/certificate-photo](https://github.com/liuxiaojun666/certificate-photo) | 其他 | JavaScript | 672 | 待确认 | 一个开源的证件照生成的微信小程序，可以自动扣图，并更换服装和发型。（已迁移至 liuxiaojun666/certificate-photo） | 241 |
| 欢乐斗地主 | [palemoky/fight-the-landlord](https://github.com/palemoky/fight-the-landlord) | 其他 | Go | 667 | 待确认 | 开源的终端斗地主游戏，使用 Go 语言实现，支持联网对战、断线重连、智能机器人等功能。 | 399 |
| Melody Auth | [ValueMelody/melody-auth](https://github.com/ValueMelody/melody-auth) | 其他 | TypeScript | 665 | 待确认 | 自搭建的身份认证服务，支持社交平台、邮箱、短信等认证方式，可以作为 Auth0 的替代品。 | 355 |
| Bot Aquarium | [fafrd/aquarium](https://github.com/fafrd/aquarium) | 其他 | Go | 659 | 待确认 | 一个 Linux 系统运行的虚拟机，特点是完全交给 OpenAI 控制。 你描述想用虚拟机完成的任务，它把这段描述传给 OpenAI，并且自动执行返回的命令。等到虚拟机出来了... | 251 |
| kooky | [iAmCorey/kooky](https://github.com/iAmCorey/kooky) | 其他 | Swift | 658 | 待确认 | 专为 AI coding 优化的极简 macOS 终端，可以一键启动 Claude Code/Codex 等各种agent，分屏运行和显示状态。 | 396 |
| create-chart | [food-billboard/create-chart](https://github.com/food-billboard/create-chart) | 其他 | TypeScript | 650 | 待确认 | 一个基于 echarts 的可视化大屏设计器。 | 252 |
| Music Time | [swdotcom/swdc-vscode-musictime](https://github.com/swdotcom/swdc-vscode-musictime) | 其他 | TypeScript | 638 | 待确认 | VS Code 的插件，可以根据编写代码的风格和速度，自动播放从 Spotify 选择的最能促进生产率的歌曲。 | 155 |
| LockIME | [oomol-lab/LockIME](https://github.com/oomol-lab/LockIME) | 其他 | Swift | 637 | 待确认 | macOS 的输入法锁定工具，可以指定不同应用的默认输入法。 | 401 |
| FilesRemote | [allanrbo/filesremote](https://github.com/allanrbo/filesremote) | 其他 | C++ | 635 | 否 | 一个 SSH 图形界面的文件管理器，通过 SSH 登录远程服务器，然后像管理本地文件一样，管理远程文件。 | 177 |
| Birth | [iAmCorey/birth](https://github.com/iAmCorey/birth) | 其他 | Swift | 635 | 待确认 | 开源的 macOS 启动项管理工具，把系统里每一个后台项、守护进程和登录项收进同一个窗口，可以一键停用或移除。 | 406 |
| 红枫云盘 | [honmaple/maple-file](https://github.com/honmaple/maple-file) | 其他 | Dart | 629 | 待确认 | 一个多协议云端文件存储的客户端，支持安卓和 macOS，基于 Flutter + Go 开发。 | 331 |
| VizGPT | [ObservedObserver/viz-gpt](https://github.com/ObservedObserver/viz-gpt) | 其他 | TypeScript | 619 | 待确认 | 一个对话式的可视化图表生成工具，用户使用自然语言告诉 AI 生成什么样的图表，可以多轮调整。 | 254 |
| IntraScribe | [weynechen/intrascribe](https://github.com/weynechen/intrascribe) | 其他 | TypeScript | 619 | 待确认 | 面向企事业单位内网环境的一个“语音转文字”的管理协作平台。 | 362 |
| eslint-plugin-check-file | [dukeluo/eslint-plugin-check-file](https://github.com/dukeluo/eslint-plugin-check-file) | 其他 | JavaScript | 616 | 待确认 | 一个 ESLint 插件，检查文件名是否符合指定规则。 | 256 |
| 联网麻将游戏 | [liumengniu/majiang](https://github.com/liumengniu/majiang) | 其他 | TypeScript | 610 | 待确认 | 麻将游戏的一个开源实现，分成服务端和客户端。 | 320 |
| snowmachine | [sontek/snowmachine](https://github.com/sontek/snowmachine) | 其他 | Python | 609 | 待确认 | 一个 Python 脚本，可以在终端窗口显示下雪和圣诞树。 | 283 |
| kafka-console-ui | [xxd763795151/kafka-console-ui](https://github.com/xxd763795151/kafka-console-ui) | 其他 | Java | 608 | 待确认 | 一款轻量级的 Kafka 可视化管理平台。 | 263 |
| OutfitAnyone AI | [ihmily/outfit-anyone](https://github.com/ihmily/outfit-anyone) | 其他 | Python | 607 | 待确认 | 一个模特换衣的 AI 模型，只要上传服饰平铺图，就可以生成模特的试衣结果。（已归档） | 298 |
| carnage3d | [codenamecpp/carnage3d](https://github.com/codenamecpp/carnage3d) | 其他 | C++ | 602 | 待确认 | 3D 游戏《GTA1》的开源克隆，已经基本可玩。 | 86 |
| ZeroLaunch-rs | [ghost-him/ZeroLaunch-rs](https://github.com/ghost-him/ZeroLaunch-rs) | 其他 | Rust | 601 | 待确认 | Windows 应用启动器，拼音模糊匹配，基于 Rust + Tauri + Vue.js。 | 378 |
| intellij-media-player | [wuyr/intellij-media-player](https://github.com/wuyr/intellij-media-player) | 其他 | Kotlin | 601 | 待确认 | 这个插件可以让 JetBrains 公司的 IDE，在背景里面播放视频。适合在同一个窗口，一边编码，一边看视频。 | 175 |
| easy-service | [pandolia/easy-service](https://github.com/pandolia/easy-service) | 其他 | C# | 595 | 待确认 | 一个开源工具，将程序注册为 Windows 的系统服务。 | 86 |
| Auto Paper Digest (APD) | [brianxiadong/auto-paper-digest](https://github.com/brianxiadong/auto-paper-digest) | 其他 | Python | 584 | 待确认 | 一个 AI 应用，自动从 arXiv 抓取每周的热门 AI 论文，通过 NotebookLM 生成视频讲解，并能发布到抖音。 | 381 |
| SSHFS | [deadbeefsociety/sshfs](https://github.com/deadbeefsociety/sshfs) | 其他 | C | 584 | 否 | 这个工具使用 SSH 协议，将远程服务器挂载成本地目录。（已归档） | 277 |
| lazykube | [TNK-Studio/lazykube](https://github.com/TNK-Studio/lazykube) | 其他 | Go | 583 | 待确认 | k8s 终端可视化管理器 。 | 134 |
| Lixian.Online | [LiaoGuoYin/lixian.online](https://github.com/LiaoGuoYin/lixian.online) | 其他 | TypeScript | 579 | 否 | 获取 VSCode 插件、Chrome 扩展和 Docker 镜像的离线安装包的工具，代码开源。 | 391 |
| Obsidian 云盘同步插件 | [ai-bytedance/obsidian-cloud-sync](https://github.com/ai-bytedance/obsidian-cloud-sync) | 其他 | TypeScript | 577 | 待确认 | 一个开源的 Obsidian 插件，将笔记自动同步到多种云盘服务。 | 341 |
| tsshd | [trzsz/tsshd](https://github.com/trzsz/tsshd) | 其他 | Go | 575 | 否 | SSH 服务器登录协议的全新实现，特点是连接不掉线，可以重连前一个对话。 | 382 |
| KoalaQA | [chaitin/KoalaQA](https://github.com/chaitin/KoalaQA) | 其他 | TypeScript | 569 | 待确认 | 开源的 AI 客服系统，可以搭建问答平台、开发者社区、用户服务社区。 | 375 |
| FeedFuse | [BryanHoo/FeedFuse](https://github.com/BryanHoo/FeedFuse) | 其他 | TypeScript | 567 | 待确认 | 一个加入 AI 功能的 RSS web 阅读器，自动抓取全文，提供 AI 摘要和翻译。 | 396 |
| gpt-commit-summarizer | [KanHarI/gpt-commit-summarizer](https://github.com/KanHarI/gpt-commit-summarizer) | 其他 | JavaScript | 563 | 待确认 | 一个 GitHub Action 脚本，向仓库提交代码时，它会使用 AI 分析，自动生成本次提交的主要内容，参见介绍文章。用户需要有 OpenAI API 密钥。 | 235 |
| jsonbase | [syamdanda/jsonbase](https://github.com/syamdanda/jsonbase) | 其他 | JavaScript | 560 | 否 | 一个 JavaScript 数据库，后端数据都存成 JSON 格式文件，可以用来学习怎么自己实现关系型数据库。（已迁移至 syamdanda/jsonbase） | 115 |
| webcam-filters | [jashandeep-sohi/webcam-filters](https://github.com/jashandeep-sohi/webcam-filters) | 其他 | Python | 551 | 待确认 | Linux 软件，为摄像头的直播视频添加各种实时的图像过滤器（目前只有背景模糊这一个过滤器），适合用于视频会议。 | 177 |
| linkding-cn | [WooHooDai/linkding-cn](https://github.com/WooHooDai/linkding-cn) | 其他 | Python | 546 | 待确认 | 基于网络书签应用 linkding 的中文加强版。 | 368 |
| stpyv8 | [cloudflare/stpyv8](https://github.com/cloudflare/stpyv8) | 其他 | C++ | 542 | 待确认 | 一个引入 V8 引擎的 Python 模块，使得 Python 程序里面可以写 JavaScript 代码。（已归档；已迁移至 cloudflare/stpyv8） | 94 |
| Rust JVM | [douchuan/jvm](https://github.com/douchuan/jvm) | 其他 | Rust | 542 | 待确认 | 一个示例项目，使用 Rust 语言写的 JVM 虚拟机。 | 96 |
| playCaptcha | [mortspace/playcaptcha](https://github.com/mortspace/playcaptcha) | 其他 | TypeScript | 534 | 待确认 | 一个抓娃娃机的 Captcha 库，用来识别访问者是否机器人。 | 402 |
| tsimp | [tapjs/tsimp](https://github.com/tapjs/tsimp) | 其他 | JavaScript | 531 | 待确认 | 一个 Node.js 的 TypeScript 加载器，也就是说，它可以让 Node.js 运行 TS 脚本。 | 315 |
| waveshare-epaper-display | [mendhak/waveshare-epaper-display](https://github.com/mendhak/waveshare-epaper-display) | 其他 | Python | 529 | 待确认 | 这个仓库提供所有代码，教你用树莓派和电子墨水屏，搭建一个天气时间信息的显示屏。 | 186 |
| tomato-clock | [coolcode/tomato-clock](https://github.com/coolcode/tomato-clock) | 其他 | Python | 526 | 待确认 | 一个实现番茄工作法（将工作划分为25分钟的片段）的 Python 小脚本。 | 98 |
| self-driving-toy-car | [experiencor/self-driving-toy-car](https://github.com/experiencor/self-driving-toy-car) | 其他 | Jupyter Notebook | 522 | 待确认 | 一个开源的自动驾驶玩具车，在小车上面绑了一个树莓派和摄像头。 | 8 |
| ATBClone | [aitobox/ATBClone](https://github.com/aitobox/ATBClone) | 其他 | Python | 520 | 待确认 | 开源的 macOS 应用，允许应用程序多开，并进行分身管理。 | 411 |
| RedisFX | [tanhuang2016/RedisFX](https://github.com/tanhuang2016/RedisFX) | 其他 | Java | 520 | 待确认 | 轻量级的 Redis 图形界面，使用 JavaFX 开发，运行在 JVM 上。 | 373 |
| Killersheep | [vim/killersheep](https://github.com/vim/killersheep) | 其他 | Vim Script | 515 | 待确认 | 一个 Vim 游戏，主要目的是展示 Vim 8.2 的新功能。 | 92 |
| LiteOps | [opsre/LiteOps](https://github.com/opsre/LiteOps) | 其他 | Python | 513 | 待确认 | 一个自搭建的轻量级 DevOps 平台，用来管理 CI/CD 操作。 | 356 |
| BaseMap | [bojue/BaseMap](https://github.com/bojue/BaseMap) | 其他 | JavaScript | 509 | 待确认 | 一个开源的机房平面图（园区，楼栋，楼层，房间）绘制工具，也可用来生成办公室、工厂、园区的平面图。 | 198 |
| Lynx Proxy | [xin2017338/lynx-proxy](https://github.com/xin2017338/lynx-proxy) | 其他 | Rust | 503 | 否 | 开源服务器，代理 HTTP/HTTPS 和 WebSocket 流量，内置 Web 管理界面。（已迁移至 xin2017338/lynx-proxy） | 350 |
| cherry | [Windsooon/cherry](https://github.com/Windsooon/cherry) | 其他 | Python | 500 | 待确认 | 一个基于机器学习的简易中文文本分类器，可以给出输入的中文内容的类别。 | 78 |
| Textual Markdown Browser | [willmcgugan/textual-markdown](https://github.com/willmcgugan/textual-markdown) | 其他 | Python | 497 | 待确认 | 一个终端窗口的 Markdown 文件渲染器，适合用来在终端下阅读 Markdown 文件。（已归档） | 253 |
| 分镜大师 | [BroderQi/Storyboard](https://github.com/BroderQi/Storyboard) | 其他 | C# | 492 | 待确认 | 开源的 Windows 应用，使用 AI 对视频进行分镜。 | 383 |
| seafox | [KFlash/seafox](https://github.com/KFlash/seafox) | 其他 | TypeScript | 489 | 待确认 | 一个 TypeScript 写的 JavaScript 解析器，也就是说使用 JavaScript 解析 JavaScript，支持最新的 ES2020 语法。 | 118 |
| Gblog | [godruoyi/gblog](https://github.com/godruoyi/gblog) | 其他 | Astro | 481 | 待确认 | 一个开源的、基于 Astro 的博客项目。 | 304 |
| RSS.Beauty | [miantiao-me/RSS.Beauty](https://github.com/miantiao-me/RSS.Beauty) | 其他 | Astro | 477 | 待确认 | 将普通的 RSS/Atom 订阅源转换成美观的阅读界面，代码开源。（已迁移至 miantiao-me/RSS.Beauty） | 332 |
| edge-next-starter | [TangSY/edge-next-starter](https://github.com/TangSY/edge-next-starter) | 其他 | TypeScript | 477 | 否 | 面向出海项目的 Next.js + Cloudflare 全栈项目模板，集成 Edge Runtime、D1 数据库、R2 存储。 | 379 |
| Jwno | [agent-kilo/jwno](https://github.com/agent-kilo/jwno) | 其他 | Janet | 476 | 待确认 | 网友开源的 Windows 10/11 平铺窗口管理器，键盘驱动。 | 349 |
| QWER | [kwchang0831/svelte-QWER](https://github.com/kwchang0831/svelte-QWER) | 其他 | Svelte | 476 | 待确认 | 用 SvelteKit 打造的一个静态博客系统。 | 223 |
| charts-rs | [vicanso/charts-rs](https://github.com/vicanso/charts-rs) | 其他 | Rust | 467 | 待确认 | 用 Rust 编写的图表库，不依赖浏览器和 Node.js，直接得到 SVG 和图片文件，图表语法借鉴 ECharts。 | 415 |
| Alle | [bestruirui/Alle](https://github.com/bestruirui/Alle) | 其他 | TypeScript | 464 | 待确认 | 开源的邮件聚合管理平台，基于 Cloudflare Workers 部署。在一个界面查看所有邮箱的收件，并带有邮件的 AI 处理。 | 373 |
| Youka | [youkaclub/youka-desktop](https://github.com/youkaclub/youka-desktop) | 其他 | 未知 | 460 | 待确认 | 一个卡拉OK生成器，它可以从 Youtube 下载音乐视频，然后配上歌词，生成卡拉OK视频。 | 113 |
| cpx | [11happy/cpx](https://github.com/11happy/cpx) | 其他 | Rust | 457 | 待确认 | Linux 基础命令 cp 的增强版，拷贝文件时带进度条，支持并发拷贝和断点续传，参见介绍文章。 | 384 |
| Peninsula | [celve/Peninsula](https://github.com/celve/Peninsula) | 其他 | Swift | 457 | 待确认 | 基于 macOS 刘海的窗口管理器和消息中心。 | 328 |
| CablePeek | [diegobruegger-prog/cablepeek](https://github.com/diegobruegger-prog/cablepeek) | 其他 | Swift | 457 | 待确认 | 开源的 Mac 应用，电脑插入 USB-C 设备后，在端口旁边的屏幕上显示该设备的速度或充电功率。 | 422 |
| Zvm | [5A59/Zvm](https://github.com/5A59/Zvm) | 其他 | Python | 455 | 待确认 | 一款 Python 实现的 "超轻量级" JVM，代码简单，结构清晰，方便学习 JVM 原理。 | 66 |
| DeepSeek Coder | [sing1ee/deepseekCoder](https://github.com/sing1ee/deepseekCoder) | 其他 | TypeScript | 454 | 待确认 | 根据提示生成 App，基于 DeepSeek V3 模型。 | 332 |
| js.cool | [willin/js.cool](https://github.com/willin/js.cool) | 其他 | JavaScript | 451 | 待确认 | 为开源项目提供免费的`js.cool`的子域名，类似`js.org`，支持 CNAME 绑定。（已迁移至 willin/js.cool） | 121 |
| Subtitle | [innovatorved/subtitle](https://github.com/innovatorved/subtitle) | 其他 | Python | 443 | 待确认 | 一个 Python 程序，使用开源 Whisper ASR 模型进行语音识别，生成本地视频的字幕。 | 302 |
| brickr | [ryantimpe/brickr](https://github.com/ryantimpe/brickr) | 其他 | R | 443 | 待确认 | 该软件可以生成 3D 的乐高积木图像，使用 R 语言编写。 | 54 |
| Just World License | [raisely/NoHarm](https://github.com/raisely/NoHarm) | 其他 | 未知 | 432 | 待确认 | JWL 是一种软件许可证，称为公平世界许可证。采用这个许可证的软件，不道德的行业不得使用，包括烟草，赌博，贩卖人口，奴役，仇恨言论的提供者等等。 它是BSD 3许可证的扩展。（已迁移至 raisely/NoHarm） | 19 |
| Walrus | [seal-io/walrus](https://github.com/seal-io/walrus) | 其他 | Go | 431 | 待确认 | 一个开源的应用管理平台，让开发人员无需了解底层平台的细节，即可自助进行部署、管理和交付。（已归档） | 268 |
| git_curate | [matt-harvey/git_curate](https://github.com/matt-harvey/git_curate) | 其他 | Ruby | 430 | 待确认 | 项目的 Git 仓库有很多分支，你都忘记了哪些分支是有用的，导致不敢删除。这个工具可以显示每个分支的详细情况，以及是否已经合并了，帮助判断是否应该删除这个分支。 | 59 |
| Copi | [s1ntoneli/Copi](https://github.com/s1ntoneli/Copi) | 其他 | Swift | 424 | 待确认 | macOS 系统的剪贴板替代工具，防止第三方应用程序访问剪贴板。 | 320 |
| diffconflicts | [whiteinge/diffconflicts](https://github.com/whiteinge/diffconflicts) | 其他 | Vim Script | 423 | 待确认 | Git 的合并算法是三方合并（three-way），有人认为这种算法并不是最好的。这里是一个两方合并算法，有兴趣的人可以用它替换到 Git 的合并算法。 | 17 |
| 自动化巡检系统 | [TheCoolQATeam/online-inspection-tracker](https://github.com/TheCoolQATeam/online-inspection-tracker) | 其他 | Java | 422 | 待确认 | 一个开源的网址状态定时巡检工具，防止指定网址出现白屏、服务无响应等问题，有异常会发送钉钉、企业微信、飞书警报，体验 Demo。 | 324 |
| Colorblindly | [oftheheadland/Colorblindly](https://github.com/oftheheadland/Colorblindly) | 其他 | JavaScript | 418 | 待确认 | Colorblindly 是一个浏览器的色盲插件，让所有图片转成色盲患者看到的样子。上图左侧是正常人看到的世界，右侧是蓝色色盲的人看到的世界。 | 29 |
| 照片修复小小助手 | [shifu-group/inpaint_wechat](https://github.com/shifu-group/inpaint_wechat) | 其他 | JavaScript | 418 | 待确认 | 一个开源的微信小程序，用来消除图片中指定的人和物，纯客户端实现，无服务端。 | 286 |
| xs 语言 | [kulics/koral](https://github.com/kulics/koral) | 其他 | Swift | 417 | 待确认 | 国人开发的编程语言，目的是提高读写效率，减轻记忆语法负担。（已迁移至 kulics/koral） | 46 |
| Lite 编程语言 | [kulics/koral](https://github.com/kulics/koral) | 其他 | Swift | 417 | 待确认 | 国产的静态编程语言，追求简单可读，目前支持转码为 C#/Go/TypeScript。（已迁移至 kulics/koral） | 70 |
| snowy | [prideout/snowy](https://github.com/prideout/snowy) | 其他 | Python | 417 | 待确认 | 一个用于操作图片的 Python3 模块。 | 23 |
| Anonymous Chat Room | [velor2012/anonymous-chat-room](https://github.com/velor2012/anonymous-chat-room) | 其他 | JavaScript | 417 | 待确认 | 一个开源的 Web 聊天软件，可以进行文字、语音聊天，并支持语音录屏。（已归档） | 250 |
| SVNAdmin | [witersen/SvnAdminV2.0](https://github.com/witersen/SvnAdminV2.0) | 其他 | PHP | 417 | 待确认 | SVN 源代码仓库的 Web 管理界面，使用 PHP 开发。 | 220 |
| apioak | [apioak/apioak](https://github.com/apioak/apioak) | 其他 | Lua | 413 | 否 | 一个开源的国产 API 网关，可以作为前后端之间的映射层。基于 OpenResty，性能好，功能强。 | 102 |
| Exthouse | [treosh/exthouse](https://github.com/treosh/exthouse) | 其他 | JavaScript | 413 | 待确认 | Chrome 浏览器的插件会对浏览器性能造成影响。这个工具可以分析评估插件对性能的影响。 | 66 |
| Himi Recorder | [jrainlau/himi-recorder](https://github.com/jrainlau/himi-recorder) | 其他 | Swift | 411 | 待确认 | 开源的 Mac 录屏应用，可以绕过录屏检测机制，让被录制的应用无法感知正在被录屏。 | 394 |
| PCB 名片 | [Hanqaqa/PCB_Business_Card](https://github.com/Hanqaqa/PCB_Business_Card) | 其他 | 未知 | 408 | 待确认 | 作者用 PCB 电路板制作名片，并且分享了设计文件。只要在他的文件基础上进行修改，然后提交给 PCB 工厂就可以了。每张名片的成本大约为几块钱人民币。 | 189 |
| Fread | [0xZhangKe/Fread](https://github.com/0xZhangKe/Fread) | 其他 | Kotlin | 406 | 待确认 | 开源的“微博客”安卓客户端，同时支持 Mastodon、Bluesky、RSS 三种协议。 | 347 |
| Flipbook Canvas | [imcuttle/flipbook-app](https://github.com/imcuttle/flipbook-app) | 其他 | JavaScript | 406 | 待确认 | 使用 AI 生成可点击的图册（一系列相关图片），根据点击位置的文字，自动进入对应的下一页图片，可以参考示例《2026世界杯》。 | 399 |
| DNS.Surf | [miantiao-me/DNS.Surf](https://github.com/miantiao-me/DNS.Surf) | 其他 | TypeScript | 404 | 待确认 | 检查域名在全球不同地区的 DNS 解析结果，代码开源。（已迁移至 miantiao-me/DNS.Surf） | 321 |
| CryptBoard.io | [MihanEntalpo/cryptboard.io](https://github.com/MihanEntalpo/cryptboard.io) | 其他 | JavaScript | 398 | 待确认 | 一个开源的网络加密剪贴板。它为每个用户生成一对密钥，其他人只有拿到（你给他们的）公钥，才能看到你张贴的内容。 | 243 |
| pyprotect | [ga0/pyprotect](https://github.com/ga0/pyprotect) | 其他 | C++ | 397 | 待确认 | 一个 Python 代码的加密器，可以防止别人看脚本源码。 | 97 |
| javaagent | [dingjs/javaagent](https://github.com/dingjs/javaagent) | 其他 | Java | 396 | 待确认 | Java 代码的监控工具，可以实现无侵入的方法级性能监控，主要特点是使用简单。 | 105 |
| node-screenshots | [nashaofu/node-screenshots](https://github.com/nashaofu/node-screenshots) | 其他 | Rust | 387 | 待确认 | 一个跨平台、零依赖的 Node.js 模块，用于截图和录屏。 | 296 |
| xpano | [krupkat/xpano](https://github.com/krupkat/xpano) | 其他 | C++ | 380 | 待确认 | 一个自动拼接多张照片的工具。 | 315 |
| push-bot | [tans/push-bot](https://github.com/tans/push-bot) | 其他 | JavaScript | 372 | 待确认 | 一个基于 wechaty 的微信推送机器人，可以用脚本向微信推送消息。 | 169 |
| Docxy | [harrisonwang/wharf](https://github.com/harrisonwang/wharf) | 其他 | Rust | 367 | 否 | 开源的 Docker Hub 镜像代理服务，可以通过它拉取容器镜像。（已迁移至 harrisonwang/wharf） | 343 |
| mblog | [mblog-backend/backend](https://github.com/mblog-backend/backend) | 其他 | Java | 366 | 待确认 | 网友开发的基于 Java + MySQL 的多用户微博系统。（已迁移至 mblog-backend/backend） | 255 |
| Polycompiler | [EvanZhouDev/polycompiler](https://github.com/EvanZhouDev/polycompiler) | 其他 | JavaScript | 362 | 待确认 | 一个有意思的项目，可以把 JS 脚本和 Python 脚本打包成一个脚本，同时能在 JS 环境和 Python 环境运行。 | 413 |
| QR Code Scanner | [wu9007/qrcode_scanner](https://github.com/wu9007/qrcode_scanner) | 其他 | Java | 359 | 待确认 | Flutter 的二维码扫描插件。（已迁移至 wu9007/qrcode_scanner） | 74 |
| speed-github | [jvxiao/speed-github](https://github.com/jvxiao/speed-github) | 其他 | Python | 358 | 待确认 | 一个修改 hosts 文件，加快 GitHub 访问速度的 Python 脚本。 这里还有一个 Cursor 的 hosts 文件生成器。 | 346 |
| Gallery-Portfolio | [linyuxuanlin/Gallery-Portfolio](https://github.com/linyuxuanlin/Gallery-Portfolio) | 其他 | JavaScript | 358 | 否 | 一个开源的“瀑布流”照片展示程序，后端可以放在免费的 Cloudflare R2（或其他兼容 AWS S3 的存储），参见 Demo。 | 302 |
| CattoPic | [Yuri-NagaSaki/CattoPic](https://github.com/Yuri-NagaSaki/CattoPic) | 其他 | TypeScript | 358 | 待确认 | 一个基于 Cloudflare Worker 的图片托管服务，将图片上传到 Cloudflare 进行推过，支持自动格式转换、标签管理。 | 379 |
| Gwitter | [SimonAKing/Gwitter](https://github.com/SimonAKing/Gwitter) | 其他 | TypeScript | 353 | 待确认 | 自搭建的个人微博平台，数据存储在 GitHub issues。 | 355 |
| Translator 快速翻译 | [AnYi-0/Translator](https://github.com/AnYi-0/Translator) | 其他 | JavaScript | 349 | 待确认 | Chrome 浏览器的离线翻译插件，基于浏览器新的 Translator API 和 Language Detector API，不用网络也能翻译。 | 362 |
| Minimalytics | [nafey/minimalytics](https://github.com/nafey/minimalytics) | 其他 | Go | 348 | 否 | 一个统计服务器，记录和监控各种事件，基于 Go 语言和 SQLite 数据库，内置 Web 界面。 | 410 |
| Caplo | [icloudza/caplo](https://github.com/icloudza/caplo) | 其他 | Swift | 347 | 待确认 | 开源的 macOS 录屏工具，录屏时遇到点击，会自动放大镜头，画面跟着鼠标移动。 | 415 |
| EaseVoice Trainer | [megaease/easevoice-trainer](https://github.com/megaease/easevoice-trainer) | 其他 | Python | 347 | 待确认 | 一个本地的声音克隆软件。 | 345 |
| wewe | [t9tio/wewe](https://github.com/t9tio/wewe) | 其他 | JavaScript | 345 | 待确认 | 微信群聊同步到 Web 的开源工具。 | 72 |
| Lucarne | [tuchg/Lucarne](https://github.com/tuchg/Lucarne) | 其他 | Rust | 345 | 待确认 | 把本地运行的 AI Agent 接到微信 / Telegram，让你离开电脑也能收到进展、审批权限、回复问题、接续会话。 | 397 |
| index-tts-lora | [asr-pub/index-tts-lora](https://github.com/asr-pub/index-tts-lora) | 其他 | Python | 344 | 待确认 | 网友基于 B 站开源的 Index-TTS 语音合成模型的微调模型，提升语音的韵律感和自然度。 | 367 |
| ai_caption_video | [alexchan197611/ai_media_assistant](https://github.com/alexchan197611/ai_media_assistant) | 其他 | Python | 343 | 待确认 | 开源的 Windows 应用，生成大字报式的中文短视频，支持关键词高亮、字幕动效、本地 TTS 配音和语音克隆。（已迁移至 alexchan197611/ai_media_assistant） | 401 |
| makeJs | [zuluoaaa/makeJs](https://github.com/zuluoaaa/makeJs) | 其他 | JavaScript | 341 | 待确认 | 一个示例项目，用 JS 写的 JS 解释器，可以用来学习用编译原理。 | 106 |
| firewalld-rest | [prashantgupta24/firewalld-rest](https://github.com/prashantgupta24/firewalld-rest) | 其他 | Go | 340 | 否 | 一个 Linux 服务器的防火墙，可以替代 fail2ban。最大特点是提供 RESTful 接口，可以通过请求更改设置。 | 124 |
| operationRecord | [liunnn1994/operationRecord](https://github.com/liunnn1994/operationRecord) | 其他 | TypeScript | 331 | 待确认 | 浏览器操作录屏工具，提供 Web 管理后台。（已归档；已迁移至 liunnn1994/operationRecord） | 46 |
| opfs-tools | [hughfenghen/opfs-tools](https://github.com/hughfenghen/opfs-tools) | 其他 | TypeScript | 326 | 待确认 | 浏览器私有文件系统 OPFS API 的一个封装库，提供更简单好用的 API。 | 292 |
| P2P Live Share | [kermanx/p2p-live-share](https://github.com/kermanx/p2p-live-share) | 其他 | TypeScript | 325 | 待确认 | 开源的 VS Code 插件，通过 P2P 连接，实现多人实时协作开发。 | 368 |
| ArXiv Daily Researcher | [yzr278892/arxiv-daily-researcher](https://github.com/yzr278892/arxiv-daily-researcher) | 其他 | Python | 320 | 待确认 | 一个 Python 应用，从 ArXiv 与顶级学术期刊获取最新论文，可配置关键词进行筛选，生成专业报告，多渠道推送。 | 387 |
| webrtc-ips | [joeymalvinni/webrtc-ip](https://github.com/joeymalvinni/webrtc-ip) | 其他 | TypeScript | 319 | 否 | 正常情况下，如果不借助服务器，客户端 JS 脚本无法获取用户 的 IP 地址。这个库使用 WebRTC，可以在客户端拿到用户的 IP 地址。 | 247 |
| LynxDB | [lynxbase/lynxdb](https://github.com/lynxbase/lynxdb) | 其他 | Go | 318 | 否 | 单个二进制文件的日志分析引擎，可以设定各种条件，从多种服务器日志提取信息。 | 395 |
| 筷字输入法 | [crazydan-studio/kuaizi-ime](https://github.com/crazydan-studio/kuaizi-ime) | 其他 | JavaScript | 317 | 待确认 | 开源的安卓汉语拼音输入法。 | 335 |
| SOML | [soml-lang/soml](https://github.com/soml-lang/soml) | 其他 | 未知 | 308 | 待确认 | 一种可以取代 JSON 的数据文件格式，消除了 JSON 的大多数缺点，更容易使用，基本上是 YAML 的简化版，提供各种语言的实现。 | 418 |
| sh.cd | [CleanIP/sh.cd](https://github.com/CleanIP/sh.cd) | 其他 | TypeScript | 306 | 否 | 一个服务器体检脚本，检查硬件、性能、IP 质量、网络质量等。 | 414 |
| Dual-Link QR Code Generator | [zacharyreese/DualQRCode](https://github.com/zacharyreese/DualQRCode) | 其他 | JavaScript | 301 | 待确认 | 生成包含两个 URL 的二维码，不同角度扫描，返回的 URL 不一样，代码开源。 | 336 |
| Git Worktree Manager | [jackiotyu/git-worktree-manager](https://github.com/jackiotyu/git-worktree-manager) | 其他 | TypeScript | 298 | 待确认 | VS Code 插件，方便在不同的 Git 仓库、不同的分支之间切换。 | 340 |
| DeckTap | [Rico00121/decktap](https://github.com/Rico00121/decktap) | 其他 | TypeScript | 293 | 待确认 | 局域网的演示遥控器，在电脑上运行它，手机连上电脑，就能无线遥控幻灯片演示。 | 347 |
| 运维外挂脚本 | [eryajf/magic-of-sysuse-scripts](https://github.com/eryajf/magic-of-sysuse-scripts) | 其他 | Shell | 291 | 否 | 一个服务器运维脚本，把重复性较多的一些工作都集成在里面，方便使用。 | 122 |
| Denoflow | [denoflow/denoflow](https://github.com/denoflow/denoflow) | 其他 | TypeScript | 290 | 待确认 | 一个自动化工作流工具，只要本地安装 Deno，然后使用 Yaml 格式写一个任务配置，就能执行，相当于一个轻量级的本地化 GitHub Actions 替代品。 | 194 |
| 现代文转古文大模型 | [JianXiao2021/ancient_text_generation_LLM](https://github.com/JianXiao2021/ancient_text_generation_LLM) | 其他 | Python | 289 | 待确认 | 输入现代汉语句子，生成古汉语风格的句子，代码开源。（@JianXiao2021 开源） | 315 |
| mini-cc | [you-want/mini-cc](https://github.com/you-want/mini-cc) | 其他 | TypeScript | 288 | 待确认 | 开源的 AI 编程 Agent，作用类似于 Claude Code，采用多语言架构，目前已完成 TypeScript 实现。 | 394 |
| Ainee | [luyu0279/Ainee](https://github.com/luyu0279/Ainee) | 其他 | JavaScript | 282 | 待确认 | AI 开源笔记工具，将音频、文字、文件以及 YouTube 视频等转换为笔记。 | 350 |
| Mimic Them | [zhanchey/MimicThem](https://github.com/zhanchey/MimicThem) | 其他 | Python | 280 | 待确认 | 一个开源应用，使用字节 seedream 图像模型，复刻小红书的图文笔记，从一篇可以衍生出另一篇。 | 389 |
| workbase-server | [wanglian/workbase-server](https://github.com/wanglian/workbase-server) | 其他 | Java | 279 | 待确认 | 一个国产的开源企业通信套件，包括私有部署的邮件和聊天解决方案，并提供手机端。可以把它当做自建的 Slack。 | 52 |
| nginx 日志分析可视化 | [TurboWay/bigdata_practice](https://github.com/TurboWay/bigdata_practice) | 其他 | Python | 274 | 待确认 | 一个完整的大数据实践项目，通过 hive 分析 nginx 日志，将分析结果通过 flask + echarts 进行可视化展示。 | 123 |
| bproxy | [zobor/bproxy](https://github.com/zobor/bproxy) | 其他 | JavaScript | 274 | 待确认 | 一款抓包代理工具，可以拦截 HTTP 请求，配置文件是一个 JS 脚本。 | 282 |
| volute | [webfansplz/volute](https://github.com/webfansplz/volute) | 其他 | JavaScript | 273 | 待确认 | 一个语音工具的集成软件，文档教你如何在树莓派上使用 Node.js，搭建自己的语音助手，可以识别语音，也可以将文本转为语音。 | 132 |
| EdgeMirror | [tianrking/EdgeMirror](https://github.com/tianrking/EdgeMirror) | 其他 | JavaScript | 272 | 否 | 面向开发者的软件源 CDN 边缘镜像网关，帮助下载各种源站软件包，支持 PyPI、Hugging Face、GitHub、Docker、Go 等。 | 402 |
| 翻译侠 | [magic-FE/translate-man](https://github.com/magic-FE/translate-man) | 其他 | JavaScript | 271 | 待确认 | 浏览器翻译插件，支持 Chrome 和 Firefox，鼠标点击或选择触发翻译，可以翻译多种语言，底层为 Google translate API。 | 74 |
| Simple Chromium AI | [kstonekuan/simple-chromium-ai](https://github.com/kstonekuan/simple-chromium-ai) | 其他 | TypeScript | 270 | 待确认 | Chrome 浏览器从138版后，内置了 Gemini Nano 模型，并提供 AI Prompt API 以便调用。 这个库就是浏览器 AI Prompt API 的封装，... | 356 |
| AGI Agent | [agi-hub/AGIAgent](https://github.com/agi-hub/AGIAgent) | 其他 | Python | 269 | 待确认 | 开源的个人 AI 助手，OpenClaw 替代品，适配了国产大模型。 | 387 |
| vertigo | [jhvst/vertigo](https://github.com/jhvst/vertigo) | 其他 | Go | 265 | 待确认 | 一个 Go 语言写的博客内核，适合在它的基础上进行开发。最大特点就是所有功能都提供 REST 接口。（已迁移至 jhvst/vertigo） | 14 |
| proxychains-rs | [tianrking/proxychains-rs](https://github.com/tianrking/proxychains-rs) | 其他 | Rust | 265 | 待确认 | proxychains4 的 Rust 实现，指定某个进程走代理链。 | 390 |
| EasyImg | [chaos-zhu/easyimg](https://github.com/chaos-zhu/easyimg) | 其他 | JavaScript | 264 | 待确认 | 基于 Nuxt 4 构建的个人图床，丰富的后台配置。 | 378 |
| Open-Registry | [open-services/open-registry](https://github.com/open-services/open-registry) | 其他 | Clojure | 261 | 待确认 | 开源的 JavaScript 模块管理服务，目标是取代 npm。它希望用社区捐款来运作，而不是将 JS 模块管理的重任交给一家盈利性公司。说实话不看好，话说 npm 以前也是... | 60 |
| TransferFiles | [CoderLim/transfer-files](https://github.com/CoderLim/transfer-files) | 其他 | TypeScript | 255 | 否 | 开源的浏览器点对点文件共享工具，无需安装软件和服务器，直接在设备间传输文件和文本消息。 | 344 |
| StayFocused | [daijinhai/StayFocused](https://github.com/daijinhai/StayFocused) | 其他 | TypeScript | 252 | 待确认 | 开源的自然声音和白噪音应用。 | 336 |
| groupImg | [victorqribeiro/groupImg](https://github.com/victorqribeiro/groupImg) | 其他 | Python | 250 | 待确认 | groupImg 是一个 Python 脚本，使用 k-means 算法进行图片分类。我试了一下，效果不太好。但是代码简单，可以用作学习参考。 | 38 |
| Shaku | [JSerZANP/shaku](https://github.com/JSerZANP/shaku) | 其他 | TypeScript | 249 | 待确认 | 一个 Markdown 页面的增强渲染工具，可以基于代码块里面的注释，将代码渲染成指定样式（上图），详见介绍文章。 | 256 |
| crypto-js-wasm | [originjs/crypto-js-wasm](https://github.com/originjs/crypto-js-wasm) | 其他 | JavaScript | 249 | 待确认 | 哈希和加密算法库 crypto-js 的 wasm 版本。 | 218 |
| Eyesite | [akchro/eyesite](https://github.com/akchro/eyesite) | 其他 | JavaScript | 248 | 待确认 | 一个开源的实验项目，用摄像头捕捉用户的目光移动，从而代替鼠标，参见介绍文章。 | 353 |
| Dweb.page | [PACTCare/Dweb.page](https://github.com/PACTCare/Dweb.page) | 其他 | JavaScript | 246 | 待确认 | 这是一个写入 IPFS 的网关，可以匿名分享文件，最大不超过 1GB，有效期三天。这里有一篇介绍。 | 38 |
| Prompt Manager | [cursor-project/prompt-manager](https://github.com/cursor-project/prompt-manager) | 其他 | TypeScript | 245 | 待确认 | VS Code/Cursor 的开源插件，统一管理 AI 提示词，支持分类、搜索、导入导出。 另有一个开源应用 Prompt Shelf，通过 Web 界面，对提示词进行版本... | 358 |
| Telegram 广告拦截机器人 | [ramsayleung/bayes_spam_sniper](https://github.com/ramsayleung/bayes_spam_sniper) | 其他 | Ruby | 245 | 待确认 | 开源的 Telegram 机器人，使用贝叶斯算法自动拦截群组的广告帖，参见作者的介绍文章。 | 364 |
| Voxril | [Harrison-Yuan/Voxril](https://github.com/Harrison-Yuan/Voxril) | 其他 | Rust | 244 | 待确认 | 一个翻唱应用，将歌曲里面歌手的声音换成你的声音。 | 423 |
| Endless Toil | [AndrewVos/endless-toil](https://github.com/AndrewVos/endless-toil) | 其他 | Python | 243 | 待确认 | 一个 Codex 和 Claude Code 的恶作剧插件，当 AI 读取代码时，它会发出痛苦的呻吟。代码越糟糕，声音越痛苦。 | 400 |
| zebra-editor-core | [baskinwind/rich-editor](https://github.com/baskinwind/rich-editor) | 其他 | TypeScript | 242 | 待确认 | 一个开源的富文本编辑器，功能丰富。（已迁移至 baskinwind/rich-editor） | 119 |
| Tuner | [tuner-labs/tuner](https://github.com/tuner-labs/tuner) | 其他 | Vala | 242 | 待确认 | 一个极简化的互联网电台收听软件。（已迁移至 tuner-labs/tuner） | 188 |
| Home Infra | [homeinfra-org/infra](https://github.com/homeinfra-org/infra) | 其他 | Shell | 236 | 否 | 一个 Docker 镜像，提供个人或小团队使用的 DevOps 实验环境。 | 289 |
| regex | [xindoo/regex](https://github.com/xindoo/regex) | 其他 | Java | 236 | 待确认 | 一个示例项目，从0开始，使用 Java 实现一个正则表达式引擎，核心代码只有200多行，用来学习编译原理。 | 107 |
| bkhtmltopdf | [bkhtmltopdf/bkhtmltopdf](https://github.com/bkhtmltopdf/bkhtmltopdf) | 其他 | Java | 233 | 待确认 | 一个 Jar 包，将 HTML 代码渲染为 PDF 文件，基于 Chromium 的渲染引擎 Blink，是 wkhtmltopdf 的替代品。 | 369 |
| ThinNav | [DemoJ/ThinNav](https://github.com/DemoJ/ThinNav) | 其他 | TypeScript | 233 | 待确认 | 作者在 ChatGPT 的帮助下，完成的一个极简的网址导航站，自带后台管理系统，可以用作学习参考。 | 316 |
| se-script | [hvhghv/se-script](https://github.com/hvhghv/se-script) | 其他 | Shell | 233 | 待确认 | 作者写的一些 Bash 脚本，用于 Linux 系统管理。 | 358 |
| NodeBBS | [aiprojecthub/nodebbs](https://github.com/aiprojecthub/nodebbs) | 其他 | JavaScript | 232 | 待确认 | 开源的基于 JS 语言的现代论坛系统。 | 375 |
| datash | [datash/datash](https://github.com/datash/datash) | 其他 | 未知 | 232 | 待确认 | 直接从浏览器发送和接收“端对端”加密的文件。 | 54 |
| Cross Context Events | [mia1024/cross-context-events](https://github.com/mia1024/cross-context-events) | 其他 | TypeScript | 232 | 待确认 | 一个 JS 事件库，允许在多个窗口、多个 iframe 之间共享事件。也就是说，使用它在一个浏览器窗口触发事件，其它窗口也能收到。 | 173 |
| 好享记账 | [suyu610/journal-flutter](https://github.com/suyu610/journal-flutter) | 其他 | Dart | 232 | 否 | 开源的记账应用，链接是 Flutter 前端仓库，另有后端的 Java 仓库。 | 357 |
| keynavish | [lesderid/keynavish](https://github.com/lesderid/keynavish) | 其他 | D | 230 | 待确认 | 使用键盘控制鼠标运动的 Windows 软件。 | 296 |
| localroast | [caalberts/localroast](https://github.com/caalberts/localroast) | 其他 | Go | 228 | 待确认 | 一个根据 JSON 文件快速生成 API 的 Web 服务端，主要用了测试和开发环境。 | 32 |
| hr-code | [hantuzun/hr-code](https://github.com/hantuzun/hr-code) | 其他 | C | 228 | 待确认 | QR 码本质是机器可读的字符串，主要缺点是人类无法辨识。现在有人提出了一种新的QR码，机器和人类都可读。缺点就是如果字符很多，码图就会很大。 | 84 |
| Calorie Calculator | [mggger/Calorie-Calculator](https://github.com/mggger/Calorie-Calculator) | 其他 | JavaScript | 227 | 待确认 | 上传食物图片，自动计算卡路里，基于 Google Gemini AI。 | 294 |
| imglib | [nackily/imglib](https://github.com/nackily/imglib) | 其他 | Java | 227 | 待确认 | 一个轻量级的 JAVA 图像处理库，简化对图像的常见处理。 | 240 |
| Fake Mail | [CH563/fakemail](https://github.com/CH563/fakemail) | 其他 | TypeScript | 226 | 待确认 | 开源的一次性电子邮件服务，使用 Cloudflare worker + Astro 开发，收到的邮件存在 Cloudflare KV，2小时后自动删除。 | 333 |
| Supa Simple Socket | [JustinGastby/supa-simple-socket](https://github.com/JustinGastby/supa-simple-socket) | 其他 | TypeScript | 226 | 待确认 | 网友投稿的 WebSocket 的 JS 客户端库，支持心跳机制、断点重连、事件订阅和文件传输。 | 343 |
| Issues Translate Action | [dromara/issues-translate-action](https://github.com/dromara/issues-translate-action) | 其他 | TypeScript | 224 | 待确认 | 一个 GitHub Actions 脚本，定时运行脚本机器人，将非英语的 Issue 自动翻译成英语。（已迁移至 dromara/issues-translate-action） | 150 |
| Gaia | [boommanpro/gaia-workflow-engine](https://github.com/boommanpro/gaia-workflow-engine) | 其他 | Java | 223 | 待确认 | 基于字节 flowgram.ai 的 AI 工作流编辑器。 | 405 |
| SQLucky | [tenie/SQLucky](https://github.com/tenie/SQLucky) | 其他 | Java | 222 | 否 | 一款开源的数据库可视化操作工具，基于 Java，用来平替同类付费软件。 | 257 |
| maven-git-code-format | [Cosium/git-code-format-maven-plugin](https://github.com/Cosium/git-code-format-maven-plugin) | 其他 | Java | 221 | 待确认 | 一个 Maven 插件，根据谷歌公司的样式要求，自动对 Java 代码进行样式美化。（已迁移至 Cosium/git-code-format-maven-plugin） | 107 |
| IDP | [BaihaiAI/IDP](https://github.com/BaihaiAI/IDP) | 其他 | TypeScript | 218 | 待确认 | 一个国产的 IDE，支持 Python 和 SQL，适用于数据工程师。 | 241 |
| coderplanets | [coderplanets/coderplanets_server](https://github.com/coderplanets/coderplanets_server) | 其他 | Elixir | 216 | 待确认 | 小众语言的社区，可以建立各种主题的子社区。CodePlantes 是开源的，服务端使用 Elixir 语言编写。（已归档） | 48 |
| unicode-style | [ekmartin/unicode-style](https://github.com/ekmartin/unicode-style) | 其他 | JavaScript | 214 | 待确认 | Unicode 本身就带有粗体、斜体字符（只限于拉丁字母），这个工具就采用这些字符进行文本的格式化。然后，不管复制到那里，文本都带有格式。 | 20 |
| MacOS Live Screensaver | [hauxir/macos-live-screensaver](https://github.com/hauxir/macos-live-screensaver) | 其他 | Swift | 211 | 待确认 | 一个开源的 macOS 屏保程序，能够播放流媒体，支持接入 Youtube。 | 371 |
| 996.Blockchain | [996BC/996.Blockchain](https://github.com/996BC/996.Blockchain) | 其他 | Go | 209 | 待确认 | 一个区块链项目，专门用于保存加班记录，用户可以把自己的加班记录存到区块链。（已归档） | 73 |
| FoldGit | [dufu1991/foldgit](https://github.com/dufu1991/foldgit) | 其他 | Swift | 208 | 待确认 | 约 4 MB 的轻量级原生 macOS Git 客户端，集中管理多个仓库与工作树。 | 417 |
| 一点守护 | [xautlx/doti-kids-router](https://github.com/xautlx/doti-kids-router) | 其他 | ucode | 208 | 待确认 | Openwrt 路由器系统的插件，用来管理孩子的上网时间，到点只限速不断网，家长用微信小程序进行管理。 | 422 |
| SQLiteAnything | [topcss/SQLiteAnything](https://github.com/topcss/SQLiteAnything) | 其他 | Python | 207 | 否 | 这个项目使用 Python 脚本，以 SQLite 为基础提供12种数据库服务（比如 Redis、Kafka、MQTT、Elasticsearch），每种服务的协议接口都做好了。 | 423 |
| tbify | [fjc0k/tbify](https://github.com/fjc0k/tbify) | 其他 | TypeScript | 206 | 否 | 国内连接 npm 源服务器很慢，tbify 这个工具可以自动将 npm、yarn 等包管理工具连上国内的淘宝镜像，对工具和系统都是非侵入性的。 | 117 |
| CleanYourMac | [GitDzreal93/clean-your-mac](https://github.com/GitDzreal93/clean-your-mac) | 其他 | TypeScript | 203 | 待确认 | 开源的 Mac 应用，智能清理工具，使用 AI 分析要删除的文件。 | 362 |
| Query GPT | [zhangchenchen/query_gpt](https://github.com/zhangchenchen/query_gpt) | 其他 | JavaScript | 203 | 待确认 | 一个开源应用，通过 AI 模型，将自然语言转成 SQL 语言。 | 344 |
| greendns | [faicker/greendns](https://github.com/faicker/greendns) | 其他 | Python | 201 | 待确认 | 一个防止 DNS 污染且 CDN 友好的开源 DNS 服务端。 | 49 |
| rss_everyday | [dianbanjiu/rss_everyday](https://github.com/dianbanjiu/rss_everyday) | 其他 | Go | 199 | 待确认 | 一个 GitHub Actions 模板，每天定时运行，将 RSS 内容推送到 Telegram 频道。（已迁移至 dianbanjiu/rss_everyday） | 151 |
| Webcam Runner | [Jamesun921/cam-run](https://github.com/Jamesun921/cam-run) | 其他 | JavaScript | 199 | 待确认 | 一个对着电脑摄像头的开源跑步游戏，检测用户动作来控制游戏角色在无限场景中奔跑，适合室内锻炼身体。 | 342 |
| Docker Pull Script | [luckfu/docker_pull](https://github.com/luckfu/docker_pull) | 其他 | Python | 199 | 否 | 一个 Python 脚本，用于从指定镜像源下载 Docker 镜像，支持并发下载、智能缓存（layer 增量更新）。（[@luckfu]( #issuecomment-320... | 362 |
| 破框 | [holynova/photo-breakout](https://github.com/holynova/photo-breakout) | 其他 | JavaScript | 198 | 待确认 | 为照片添加背景网格，做出人物"跃出"网格的效果。 | 424 |
| vscode-gptcommit | [pwwang/vscode-gptcommit](https://github.com/pwwang/vscode-gptcommit) | 其他 | TypeScript | 198 | 待确认 | VS Code 插件，使用 GPT 模型自动生成 Git 提交说明。 | 242 |
| jerverless | [jerverless/jerverless](https://github.com/jerverless/jerverless) | 其他 | Java | 197 | 否 | jerverless 是一个 Web 服务器，可以将任何语言的程序转为 Serverless 函数，从网络调用。它会把源程序放在 Docker 容器里面运行，然后提供 Web...（已归档） | 39 |
| Tada | [LoadShine/tada](https://github.com/LoadShine/tada) | 其他 | TypeScript | 197 | 待确认 | 开源的任务管理应用，带有 AI 总结功能。 | 379 |
| material-admin | [enilu/material-admin](https://github.com/enilu/material-admin) | 其他 | JavaScript | 196 | 待确认 | 基于 Spring Boot 的 Material Design 风格的通用后台管理系统。 | 75 |
| BrutalityExtractor | [hxz393/BrutalityExtractor](https://github.com/hxz393/BrutalityExtractor) | 其他 | Python | 196 | 待确认 | Windows 解压软件，针对多核 CPU 和高速固态硬盘优化，实现多进程同时解压，比普通解压软件速度快。 | 259 |
| Daily-warm | [ISeekTruth/daily-warm](https://github.com/ISeekTruth/daily-warm) | 其他 | Go | 195 | 待确认 | 一个 Go 语言脚本，每天向指定邮箱发送一封邮件，里面是天气、名言、诗歌。（已迁移至 ISeekTruth/daily-warm） | 84 |
| Hongdown | [dahlia/hongdown](https://github.com/dahlia/hongdown) | 其他 | Rust | 193 | 待确认 | Markdown 文本的格式美化器，根据预设的规则，修改 Markdown 文本的风格样式。 | 381 |
| typing-practice | [wincatcher/typing-practice.toolsnav.top](https://github.com/wincatcher/typing-practice.toolsnav.top) | 其他 | TypeScript | 193 | 待确认 | 开源的英文打字练习工具。 | 324 |
| binglish | [klemperer/binglish](https://github.com/klemperer/binglish) | 其他 | Python | 192 | 待确认 | 一个 Python 脚本，自动为 Windows 更换必应 Bing 每日壁纸，并在壁纸上添加“每日单词”，AI 生成单词解释和例句。 | 367 |
| KeyClicker | [jaywcjlove/key-clicker](https://github.com/jaywcjlove/key-clicker) | 其他 | Swift | 191 | 待确认 | 开源的 macOS 应用，打字时模拟机械键盘和打字机的声音，有200多种声效。 | 334 |
| js-ziju | [wizardpisces/js-ziju](https://github.com/wizardpisces/js-ziju) | 其他 | TypeScript | 191 | 待确认 | 一个自制的编译器，可以将 JS 代码输出为 LLVM IR 格式和 X86 Assembly 语言。 | 174 |
| text-watermark | [zengkan0703/text-watermark](https://github.com/zengkan0703/text-watermark) | 其他 | JavaScript | 190 | 待确认 | 一个 npm 模块，借助零宽度字符，在文本里面插入（或解码）不可见的文字水印。 | 224 |
| AutoMono | [0matgal0/AutoMono](https://github.com/0matgal0/AutoMono) | 其他 | 未知 | 188 | 待确认 | 一种专门用于编程的开源等宽字体。 | 28 |
| BrainKernel | [mprajyothreddy/brainkernel](https://github.com/mprajyothreddy/brainkernel) | 其他 | Python | 186 | 待确认 | 一个终端应用，使用 AI 分析每个进程，一旦识别为恶意进程，就把它终止。 | 385 |
| Stream Panel | [bywwcnll/StreamPanel](https://github.com/bywwcnll/StreamPanel) | 其他 | JavaScript | 185 | 否 | Chrome 浏览器开发者工具的一个扩展，用来调试服务器发送事件 (SSE) 和 Fetch 的流式连接。 | 380 |
| readNeo | [extrastu/readneo](https://github.com/extrastu/readneo) | 其他 | TypeScript | 185 | 待确认 | 微信读书数据面板，连接微信读书 Skill API，可视化书架、阅读统计、笔记划线，提供一键导出。 | 399 |
| Node.js 爬虫示例 | [poozhu/crawler-for-github-trending](https://github.com/poozhu/crawler-for-github-trending) | 其他 | JavaScript | 185 | 待确认 | 一个 Node.js 爬虫的示例项目，帮助感兴趣的同学了解爬虫的实现。（已迁移至 poozhu/crawler-for-github-trending） | 74 |
| TransBridge | [fruitbars/transbridge](https://github.com/fruitbars/transbridge) | 其他 | Go | 180 | 待确认 | 一个开源的翻译 API 代理服务，可以接入各种大模型，对外提供翻译服务，试用 Demo。 | 341 |
| github-daily | [headllines/github-daily](https://github.com/headllines/github-daily) | 其他 | JavaScript | 180 | 待确认 | 通过 GitHub 的 Action 定时执行脚本，获取 GitHub Trending Top 10，并且记录到了项目的 issue 里。用户可以通过 watch GitH... | 129 |
| Clang.js | [luoxuhai/clang.js](https://github.com/luoxuhai/clang.js) | 其他 | JavaScript | 180 | 待确认 | 在浏览器直接运行 C/C++ 代码。（已归档） | 264 |
| DCNews | [121812/dcnews](https://github.com/121812/dcnews) | 其他 | Go | 179 | 待确认 | 一个开源的 Go 应用，将微信群的聊天消息，自动同步到预设的 Discord 频道。（已归档） | 268 |
| mainonly | [jerrylususu/mainonly](https://github.com/jerrylususu/mainonly) | 其他 | JavaScript | 179 | 待确认 | 一个浏览器 Bookmarklet（书签工具），用户选中一个页面元素，它可以隐藏其他元素，适合用来专注阅读。 | 285 |
| so_stupid_search | [Lisprez/so_stupid_search](https://github.com/Lisprez/so_stupid_search) | 其他 | Rust | 179 | 待确认 | 一个搜索命令 grep 的替代品，使用 Rust 语言编写，有更好的速度和输出界面。（已迁移至 Lisprez/so_stupid_search） | 70 |
| Daily Commit Summarizer | [nanbingxyz/daily-commit-summarizer](https://github.com/nanbingxyz/daily-commit-summarizer) | 其他 | TypeScript | 179 | 待确认 | 一个 GitHub Actions 模版，用来为指定仓库的代码提交，生成每日的总结报告，发送到飞书。 | 363 |
| TermClean | [daijinhai/TermClean](https://github.com/daijinhai/TermClean) | 其他 | TypeScript | 178 | 待确认 | macOS 开源应用，在终端界面显示各种软件包占用的磁盘空间，并提供清除软件包功能。 | 383 |
| Linux Router | [Jaksay/Linux-Router](https://github.com/Jaksay/Linux-Router) | 其他 | Python | 178 | 待确认 | 将 Debian 或 Armbian 设备变成路由器，并提供一个清晰的 Web 控制台。 | 406 |
| mini-stores | [linjc/mini-stores](https://github.com/linjc/mini-stores) | 其他 | TypeScript | 178 | 待确认 | 小程序状态管理库，方便管理页面状态，支持各公司的小程序。 | 176 |
| SimonAKing-Gallery | [SimonAKing/AnimatedGallery](https://github.com/SimonAKing/AnimatedGallery) | 其他 | JavaScript | 178 | 否 | 后端的 JS 相册应用，瀑布流展示图片，指定图片目录，直接运行即可。 | 349 |
| NPMprune | [0xAHC/npmprune](https://github.com/0xAHC/npmprune) | 其他 | Shell | 177 | 待确认 | 一个 Shell 脚本，删除 node_modules 目录里面各个模块的多余文件（比如 markdown 文件），有利于容器打包时减少体积。（已迁移至 0xAHC/npmprune） | 290 |
| 小米笔记的 Obsidian 插件 | [emac/obsidian-minote-plugin](https://github.com/emac/obsidian-minote-plugin) | 其他 | TypeScript | 174 | 待确认 | 它将小米云服务里面的小米笔记，转换为 Markdown 格式保存到 Obsidian 文件夹。 | 343 |
| Gemini Pro Chat | [lchh5/GeminiPro-Next-Web](https://github.com/lchh5/GeminiPro-Next-Web) | 其他 | TypeScript | 173 | 待确认 | 作者修改了 ChatGPT Next Web 的源码，使其可以用于 Gemini Pro，这里是 demo。 | 288 |
| RCT | [xaecbd/RCT](https://github.com/xaecbd/RCT) | 其他 | Java | 171 | 待确认 | 一个通过解析 rdb 文件对 redis 内存结构分析的一站式平台。 | 51 |
| markdown-it-ts | [Simon-He95/markdown-it-ts](https://github.com/Simon-He95/markdown-it-ts) | 其他 | TypeScript | 170 | 待确认 | Markdown 语法解析库 markdown-it 的 TypeScript 重写。 | 373 |
| podscript | [cottongeeks/podscript](https://github.com/cottongeeks/podscript) | 其他 | TypeScript | 169 | 待确认 | 一个 Go 语言程序，使用 AI 模型，将语音文件转成文字稿。（已归档；已迁移至 cottongeeks/podscript） | 336 |
| qqwry2mmdb | [leolovenet/qqwry2mmdb](https://github.com/leolovenet/qqwry2mmdb) | 其他 | Perl | 169 | 否 | 为抓包工具 Wireshark 引入纯真网络 IP 数据库的转换工具，用来查看 IP 归属地。 | 109 |
| MADOLA | [AI4Engr/MADOLA](https://github.com/AI4Engr/MADOLA) | 其他 | C | 168 | 待确认 | 一种新的数学脚本语言，像编程一样写数学公式，可以编译成 HTML 格式作为文档，也可以编译成 C++ 或 WebAssembly 直接运行。 | 379 |
| EasyDisplay | [SHINING-TECH/EasyDisplayClient](https://github.com/SHINING-TECH/EasyDisplayClient) | 其他 | Dart | 168 | 待确认 | 通过局域网展示数位看板的解决方案。 | 354 |
| Monocart Coverage Reports | [cenfun/monocart-coverage-reports](https://github.com/cenfun/monocart-coverage-reports) | 其他 | JavaScript | 167 | 待确认 | 一个 JS 工具库，生成 V8 格式和 Istanbul 格式的测试覆盖报告。 | 319 |
| vscode-rss | [luyuhuang/vscode-rss](https://github.com/luyuhuang/vscode-rss) | 其他 | TypeScript | 167 | 待确认 | Visual Studio Code 的插件，提供一个嵌入式的 RSS 阅读器，可以在 VScode 里面阅读新闻和博客。 | 118 |
| Dish AI Commit Gen | [littleCareless/dish-ai-commit](https://github.com/littleCareless/dish-ai-commit) | 其他 | TypeScript | 164 | 待确认 | 开源的 VS Code 插件，自动生成提交说明。 | 358 |
| DimCut | [hughfenghen/dimcut](https://github.com/hughfenghen/dimcut) | 其他 | TypeScript | 163 | 待确认 | 开源的剪辑软件，将时间轴折叠成多行，并在时间轴上方显示插入的文字，所有处理在本地浏览器完成。 | 397 |
| Makeext | [mitjafelicijan/makext](https://github.com/mitjafelicijan/makext) | 其他 | Makefile | 161 | 待确认 | 构建工具 Make 的一个扩展，让`make`命令可以输出项目的帮助信息。 | 326 |
| snapcode | [sergeichestakov/snapcode](https://github.com/sergeichestakov/snapcode) | 其他 | TypeScript | 160 | 待确认 | 一个很有创意的玩具项目，对手写的代码拍照后，通过 Google Cloud Vision 进行识别，然后自动在 repl.it 上运行。 | 119 |
| Hexo Theme Sea | [harveyzo/hexo-theme-sea](https://github.com/harveyzo/hexo-theme-sea) | 其他 | Nunjucks | 159 | 待确认 | 一款开源的 Hexo 博客主题，支持国际化和暗黑模式。（已迁移至 harveyzo/hexo-theme-sea） | 320 |
| chat.md | [rusiaaman/chat.md](https://github.com/rusiaaman/chat.md) | 其他 | Python | 159 | 待确认 | 一个 VS Code 插件，将 AI 对话框变成一个 Markdown 文件，用户的输入和 AI 的输出都自动显示在这个文件。 | 408 |
| EdgeTunnel | [tianrking/Re_edgetunnel](https://github.com/tianrking/Re_edgetunnel) | 其他 | JavaScript | 156 | 待确认 | 一个部署在 Cloudflare Workers 的隧道方案，代码进行了重构。 | 383 |
| Yozora | [yozorajs/yozora](https://github.com/yozorajs/yozora) | 其他 | TypeScript | 155 | 待确认 | 一个高度可扩展的、插件式的 Markdown 解析器，用于生成 Markdown AST（抽象语法树），可以在它的基础上，定制自己的 Markdown 解析器。 | 168 |
| CuteClock | [AkenClub/CuteClock](https://github.com/AkenClub/CuteClock) | 其他 | C++ | 153 | 待确认 | 一个开源硬件项目，基于 ESP8266 的智能时钟，可以显示时间和天气，支持小爱同学语音控制，自带 Web 和小程序客户端。 | 362 |
| GrobPaint | [groverburger/grobpaint](https://github.com/groverburger/grobpaint) | 其他 | JavaScript | 153 | 待确认 | 一个跨平台的图像编辑器，特点就是非常轻量级，可以在浏览器运行，也可以编译成二进制文件。 | 389 |
| 10xagent | [cosin2077/10xagent](https://github.com/cosin2077/10xagent) | 其他 | 未知 | 150 | 待确认 | 演示使用10行 JS 代码，通过自循环，实现一个最简单的 AI 编程代理。 | 402 |
| PodFind | [mazzzystar/PodFind](https://github.com/mazzzystar/PodFind) | 其他 | JavaScript | 146 | 待确认 | 一个开源的播客文本搜索引擎，所有代码都是 GPT-4 生成的。 | 248 |
| es\_data\_export | [chj9/es_data_export](https://github.com/chj9/es_data_export) | 其他 | Java | 144 | 待确认 | ElasticSearch 数据导出工具，目前支持json、txt。20亿的索引表中导出4000W数据只用到不到15分钟。（已迁移至 chj9/es_data_export） | 41 |
| my-github-2024 | [DevXDojo/my-github-202X](https://github.com/DevXDojo/my-github-202X) | 其他 | Python | 143 | 待确认 | 一个 Python 程序，生成你在2024年的 GitHub 代码提交统计。（已迁移至 DevXDojo/my-github-202X） | 330 |
| NoteCalc | [2234839/TsFullStack](https://github.com/2234839/TsFullStack) | 其他 | TypeScript | 142 | 待确认 | 所见即所得实时计算笔记本。 | 387 |
| copy-to-mp | [Spute/obsidian-copy-to-mp](https://github.com/Spute/obsidian-copy-to-mp) | 其他 | TypeScript | 139 | 待确认 | Obsidian 的开源插件，一键将 Obsidian 笔记复制为微信公众号的格式。 | 384 |
| 玉竹（Yuzhu） | [hefengbao/yuzhu](https://github.com/hefengbao/yuzhu) | 其他 | PHP | 137 | 待确认 | 一个简洁的博客、微博客系统，基于 PHP，自带安卓客户端。 | 319 |
| Image Manager | [hemengke1997/vscode-image-manager](https://github.com/hemengke1997/vscode-image-manager) | 其他 | TypeScript | 134 | 待确认 | VS Code 的插件，用来管理图片，支持压缩、搜索、裁剪、查找相似图片、预览大图等功能。 | 303 |
| Rename.Tools | [chenz24/rename.tools](https://github.com/chenz24/rename.tools) | 其他 | TypeScript | 133 | 待确认 | 浏览器端的批量文件重命名工具，支持各种规则设定，代码开源。 | 391 |
| Macaify | [Macaify/MacaifyApp](https://github.com/Macaify/MacaifyApp) | 其他 | Swift | 132 | 待确认 | 一个 macOS 开源应用，可以在任何 App 里选中文本，按下快捷键，通过大模型完成翻译、润色、改写、总结等操作。 | 371 |
| I Don't Care About Commit Message | [mefengl/vscode-i-dont-care-about-commit-message](https://github.com/mefengl/vscode-i-dont-care-about-commit-message) | 其他 | TypeScript | 132 | 待确认 | VS Code 插件，使用 AI 自动生成代码提交的 Commit 摘要，你就不必自己写了。它需要 OpenAI API Key。 | 262 |
| LocalhostAI | [fifteen42/localhostai](https://github.com/fifteen42/localhostai) | 其他 | TypeScript | 131 | 待确认 | Chrome 浏览器 Dev 版已经内置了 Gemini Nano 模型，这个工具可以用来跟这个内置模型交互，离线可用，试用 demo。 | 304 |
| Webhooker | [TokenRollAI/webhooker](https://github.com/TokenRollAI/webhooker) | 其他 | TypeScript | 130 | 待确认 | 一个 Webhook 的转发网关，比如把 Slack 消息转发到飞书和钉钉。 | 376 |
| notifier | [byodian/notifier](https://github.com/byodian/notifier) | 其他 | JavaScript | 127 | 待确认 | 一个 Cloudflare Worker 应用，监听 GitHub 仓库的各种事件，自动发送信息到 Telegram。 | 322 |
| Copilot Bridge | [larsbaunwall/vscode-copilot-bridge](https://github.com/larsbaunwall/vscode-copilot-bridge) | 其他 | TypeScript | 126 | 待确认 | 很多 AI 模型有 VS Code 编辑器插件，这个工具可以让 VS Code 把这些模型暴露出来，提供 API 调用。 | 368 |
| vl | [foursmith/vl](https://github.com/foursmith/vl) | 其他 | Go | 123 | 待确认 | 一个终端环境，将 VS Code 的体验搬到终端里面。 | 421 |
| relationship-ts | [ExploringTheCodeWorld/relationship-ts](https://github.com/ExploringTheCodeWorld/relationship-ts) | 其他 | TypeScript | 119 | 待确认 | 一个 JS/TS 库，用来计算中国亲戚关系（称谓），Demo 试用。 | 383 |
| SSHLLM | [aicu-icu/sshai](https://github.com/aicu-icu/sshai) | 其他 | Go | 118 | 否 | 基于 SSH 的 AI 客户端，先用 ssh 登录到服务器，然后通过它使用 AI 大模型。（已迁移至 aicu-icu/sshai） | 366 |
| MusicCard | [aidaox/MusicCard](https://github.com/aidaox/MusicCard) | 其他 | TypeScript | 118 | 待确认 | 输入网易云音乐链接，自动提取歌曲信息，生成音乐海报。 | 335 |
| flyer-maker | [vancefantasy/flyer-maker](https://github.com/vancefantasy/flyer-maker) | 其他 | Java | 114 | 待确认 | flyermaker 是一个 Java 项目的脚手架工具，支持 SpringBoot 和 SpringFramework，它允许动态生成工程代码和单元测试。 | 28 |
| fun-comment | [5A59/fun-comment](https://github.com/5A59/fun-comment) | 其他 | TypeScript | 113 | 待确认 | VS Code 插件，可以在源码文件里插入 ASCII 图像。 | 149 |
| Apitest | [sigoden/apitest](https://github.com/sigoden/apitest) | 其他 | TypeScript | 113 | 待确认 | 一个 API 测试的自动化工具，所有测试用例可以写在一个类似 JSON 的配置文件里面。 | 162 |
| VoidMuse | [voidmuse-dev/voidmuse](https://github.com/voidmuse-dev/voidmuse) | 其他 | TypeScript | 113 | 待确认 | 一个学习目录的 AI 插件，支持 IDEA 和 VS Code，代码开源，用于这类 AI 编程助手的开发教学。 | 373 |
| WorldCupVoice | [zicojiao/worldcupvoice](https://github.com/zicojiao/worldcupvoice) | 其他 | Python | 113 | 待确认 | 一个很有创意的项目，为体育比赛的直播画面，配上 AI 实时生成的赛事解说。 | 403 |
| 播客生成器 | [justlovemaki/Podcast-Generator](https://github.com/justlovemaki/Podcast-Generator) | 其他 | TypeScript | 111 | 待确认 | 开源的文本转播客工具，需要 OpenAI 密钥。 | 370 |
| EFTP | [newham/eftp](https://github.com/newham/eftp) | 其他 | 未知 | 111 | 待确认 | macOS 的 SFTP 服务的开源客户端，用来向 FTP 上传或下载文件。 | 167 |
| LiteZip | [gentpan/LiteZip](https://github.com/gentpan/LiteZip) | 其他 | Swift | 108 | 待确认 | 免费开源的 macOS 压缩与解压工具，把打包、加密、分卷和查看压缩包内容等操作放进一个窗口。 | 414 |
| Audio Transcription | [winterfx/Podcast-Transcription](https://github.com/winterfx/Podcast-Transcription) | 其他 | TypeScript | 107 | 待确认 | 将播客或音频转录成文本，并给出摘要，基于 Next.js 和 OpenAI Whisper，代码开源。 | 334 |
| NMLinux | [thongor77/nmlinux](https://github.com/thongor77/nmlinux) | 其他 | Python | 106 | 待确认 | Linux 系统的网络管理图形面板。 | 399 |
| indexeddb-fs | [playerony/indexeddb-fs](https://github.com/playerony/indexeddb-fs) | 其他 | TypeScript | 103 | 待确认 | 这个库将浏览器的 indexedDB 包装成一个文件，允许像 Node.js 的 fs 模块那样使用。 | 195 |
| markdown-tweet-scheduler | [reidjs/markdown-tweet-scheduler](https://github.com/reidjs/markdown-tweet-scheduler) | 其他 | Go | 100 | 待确认 | 使用 GitHub Actions 将仓库里面的 Markdown 文件，定时发到推特上面。 | 175 |
| explain-my-curl | [akgitrepos/explain-my-curl](https://github.com/akgitrepos/explain-my-curl) | 其他 | Go | 98 | 待确认 | curl 命令的一个终端界面，可以解释命令的运行结果。 | 387 |
| visitor-count-badge | [jwenjian/visitor-count-badge](https://github.com/jwenjian/visitor-count-badge) | 其他 | Python | 98 | 待确认 | 一个开源服务，可以统计 GitHub 仓库的 Readme 文件的阅读次数，然后生成 badge 徽章，以便挂在仓库里。（已归档） | 67 |
| Speech To Code | [pedrooaugusto/speech-to-code](https://github.com/pedrooaugusto/speech-to-code) | 其他 | TypeScript | 98 | 待确认 | 一个实验性的语音编程项目，通过口述指令生成代码，这里试用 Demo。 | 201 |
| Csv2ImageApp | [fummicc1/csv2img](https://github.com/fummicc1/csv2img) | 其他 | Swift | 97 | 待确认 | 这个开源工具可以将 CSV 文件转成图片。 | 257 |
| erra | [hughfenghen/erra](https://github.com/hughfenghen/erra) | 其他 | TypeScript | 97 | 待确认 | 一个 Node.js 的 HTTP 接口调试工具，可以拦截并修改 HTTP 通信，也可以 Mock 接口。（已归档） | 86 |
| ClonePilot | [leognon/ClonePilotExtension](https://github.com/leognon/ClonePilotExtension) | 其他 | JavaScript | 96 | 待确认 | VSCode 编辑器的插件，只要你写一个函数名，它自动去 StackOverflow 拷贝现成的代码。（已迁移至 leognon/ClonePilotExtension） | 206 |
| go-get-folder-size | [markthree/go-get-folder-size](https://github.com/markthree/go-get-folder-size) | 其他 | JavaScript | 96 | 待确认 | 一个 Node.js 库，可以递归获取一个文件夹的大小，采用 Go 语言编写，要比 Node.js 原生实现快得多。 | 241 |
| 晒窗 ShaiWin | [19y/ShaiWin](https://github.com/19y/ShaiWin) | 其他 | Rust | 95 | 待确认 | 把 Windows 窗口挂到屏幕顶端的一根晾衣绳上，点击后复原。 | 417 |
| MoCast | [ismoshushi/mocast](https://github.com/ismoshushi/mocast) | 其他 | Kotlin | 94 | 待确认 | 安卓的播客客户端，把订阅、播放、字幕、翻译放在一起，可以为英文播客生成中文字幕。 | 423 |
| pretext.video | [fifteen42/pretext-video](https://github.com/fifteen42/pretext-video) | 其他 | TypeScript | 93 | 待确认 | 基于 Pretext（文字排版计算库）的一个小应用，将摄像头捕捉的人体轮廓通过文字排版实时展示。 | 391 |
| Toolmaker | [phcp-tech/toolmaker-agent](https://github.com/phcp-tech/toolmaker-agent) | 其他 | 未知 | 92 | 待确认 | 一款自研的软件研发管理 SaaS 系统，主要面向国内的中小互联网软件企业及开发团队。（已迁移至 phcp-tech/toolmaker-agent） | 61 |
| MUSIX | [coolcode/musix](https://github.com/coolcode/musix) | 其他 | Rust | 91 | 待确认 | Rust 语言写的终端 MP3 播放器。 | 359 |
| MigicCube | [idootop/MigicCube](https://github.com/idootop/MigicCube) | 其他 | Python | 91 | 待确认 | 使用小米 AI 眼镜，在 20 步内还原任何三阶魔方，原理是识别魔方状态，然后算出解法，最后通过语音给出操作提示。 | 377 |
| AllInOneIME | [MicroZ-LLC/AllInOneIME](https://github.com/MicroZ-LLC/AllInOneIME) | 其他 | Swift | 91 | 待确认 | macOS 的开源输入法，平时可用作拼音输入，句子开头打 @ 可以在输入框中调用 AI 结果。 | 421 |
| Logcat in devtools | [nieheyong/logcat-in-devtools](https://github.com/nieheyong/logcat-in-devtools) | 其他 | TypeScript | 89 | 待确认 | 在 Chrome 开发者工具中查看安卓设备的 adb 日志。 | 321 |
| Hacker news Agent | [wjcwjc77/hacker-news-agent](https://github.com/wjcwjc77/hacker-news-agent) | 其他 | TypeScript | 88 | 待确认 | 一个需要自搭建的后台服务，从网上抓取 AI 相关新闻，并发送摘要邮件，整个过程都由 AI 完成，需要安装 Claude Code。 | 377 |
| hashplate-cn | [cunzaizhuyi/hashplate-cn](https://github.com/cunzaizhuyi/hashplate-cn) | 其他 | TypeScript | 87 | 待确认 | 一个字符串的哈希函数，生成结果为中国车牌格式，比如“渝G·VGUA1”。 | 307 |
| Antigravity Gateway | [Truthan49/Antigravity-Everywhere](https://github.com/Truthan49/Antigravity-Everywhere) | 其他 | TypeScript | 87 | 待确认 | 统一管理本地所有 AI 智能体的 Web 控制台，支持多工作区隔离、飞书远程协同、Skills 生态等。 | 391 |
| GitFolio | [azhai/gitfolio](https://github.com/azhai/gitfolio) | 其他 | Go | 86 | 待确认 | 轻量级的 Git 仓库管理系统，类似于 Gitea，支持从 GitHub 镜像同步仓库数据。 | 401 |
| rime vim | [TSalmon3/rime.vim](https://github.com/TSalmon3/rime.vim) | 其他 | C++ | 84 | 待确认 | Vim/Neovim 的一个插件，能够直接输入中文，不依赖系统的中文输入法，从而可以自动补全。 | 407 |
| Photoshot | [Abraham721/photoshot](https://github.com/Abraham721/photoshot) | 其他 | TypeScript | 81 | 待确认 | 开源的基于浏览器的图片编辑器。 | 420 |
| ItsPaint | [joshlin2201/itspaint](https://github.com/joshlin2201/itspaint) | 其他 | Swift | 79 | 待确认 | macOS 的开源画板程序，适合给截图做标注。 | 415 |
| Hyphen | [crisdosaygo/-](https://github.com/crisdosaygo/-) | 其他 | JavaScript | 78 | 待确认 | 一个 Web 组件的基类，你可以在它的基础上定义自己的 Web Component。类似的工具还有 Cami.js。（已迁移至 crisdosaygo/-） | 297 |
| opfs-finder | [hughfenghen/opfs-finder](https://github.com/hughfenghen/opfs-finder) | 其他 | Svelte | 78 | 待确认 | 在浏览器中实现 macOS Finder。 | 333 |
| Tokenwiz | [1rgs/tokenwiz](https://github.com/1rgs/tokenwiz) | 其他 | TypeScript | 77 | 待确认 | 一个模仿 OpenAI 将输入文本进行词元分解（tokenization）的开源实现。 | 404 |
| weekly-email-subscribe | [chenjiandongx/weekly-email-subscribe](https://github.com/chenjiandongx/weekly-email-subscribe) | 其他 | Python | 76 | 待确认 | 网友开发的本周刊的邮件订阅，订阅需要提交 MR 。 | 31 |
| fssh | [Mister-leo/fssh](https://github.com/Mister-leo/fssh) | 其他 | Go | 76 | 否 | 苹果笔记本的 SSH 私钥保护器，登录服务器时直接指纹认证。 | 374 |
| png | [vivaxy/png](https://github.com/vivaxy/png) | 其他 | TypeScript | 76 | 待确认 | 一个 Node.js 模块，用于 PNG 图片的解码和编码。（已归档） | 95 |
| RandomJson | [mangatmodi/RandomJson](https://github.com/mangatmodi/RandomJson) | 其他 | Kotlin | 75 | 待确认 | 一个生成随机 JSON 数据的 Kotlin/Java 库。 | 60 |
| 静态 Mastodon 服务器 | [rothgar/static-mastodon](https://github.com/rothgar/static-mastodon) | 其他 | 未知 | 75 | 否 | Mastodon 是一个分布式社交网络，作者演示了只用静态文件，就可以让别人看到你的动态，参见介绍文章。（已归档） | 243 |
| Blog Helper | [thinkycx/blog-helper](https://github.com/thinkycx/blog-helper) | 其他 | Go | 74 | 待确认 | 开源的访客统计服务，提供 PV/UV 统计、热门文章、趋势图等，一个实例服务多个站点。 | 394 |
| php-nginx | [lovefc/php-nginx](https://github.com/lovefc/php-nginx) | 其他 | PHP | 73 | 否 | 用 php 开发的类似 nginx 的 web 服务器,可用于学习。 | 311 |
| dnrm | [markthree/dnrm](https://github.com/markthree/dnrm) | 其他 | TypeScript | 72 | 待确认 | deno 实现的 npm 镜像源切换工具，每次切换都在 100ms 内，速度超级快。 | 254 |
| LiteraryClockScreenSaver | [mmattozzi/LiteraryClockScreenSaver](https://github.com/mmattozzi/LiteraryClockScreenSaver) | 其他 | Objective-C | 72 | 待确认 | Mac 的屏保程序，会显示一段文学作品的段落，里面包含了当前时间。 | 24 |
| knDB | [Knove/knDB](https://github.com/Knove/knDB) | 其他 | JavaScript | 71 | 待确认 | 一个轻量级的 Node.js 数据持久化库。 | 90 |
| RabiAPI | [RabiAPI/RabiAPI-Support](https://github.com/RabiAPI/RabiAPI-Support) | 其他 | 未知 | 71 | 待确认 | 一个 macOS App，可以直接把 Java 源码转换为markdown/asciidoc 格式的 API 接口文档，免去繁琐的手写过程。（已归档） | 130 |
| AIEntries | [berchj/AIEntries](https://github.com/berchj/AIEntries) | 其他 | PHP | 66 | 待确认 | 一个 WordPress 插件，使用 AI 生成指定主题的文章和插图。 | 309 |
| SlopGuard | [Blue-B/slopguard](https://github.com/Blue-B/slopguard) | 其他 | TypeScript | 66 | 待确认 | 一个 GitHub 应用，自动为 PR 和 issue 打上质量分，用来过滤低质量的提交。 | 401 |
| AI 星座 | [baturyilmaz/what-if-ai-agents-had-zodiac-personalities](https://github.com/baturyilmaz/what-if-ai-agents-had-zodiac-personalities) | 其他 | TypeScript | 65 | 待确认 | 一个玩笑项目，让 AI 模拟12星座人格，然后看看不同星座对同一个事件如何反应。 | 402 |
| OpenCode Mobile | [learning233/opencode_mobile](https://github.com/learning233/opencode_mobile) | 其他 | Dart | 65 | 待确认 | OpenCode 的非官方安卓客户端。 | 411 |
| tui-dashboard | [lyuangg/tui-dashboard](https://github.com/lyuangg/tui-dashboard) | 其他 | Go | 65 | 待确认 | 一个可以自定义的终端面板，通过配置定义不同的布局和内容。 | 414 |
| BiliFilter | [ddddng/BiliFilter](https://github.com/ddddng/BiliFilter) | 其他 | JavaScript | 62 | 待确认 | 基于本地大模型的 Bilibili 弹幕过滤器，对弹幕分类过滤。 | 348 |
| vscode-markdown-github | [lzm0x219/vscode-github-markdown](https://github.com/lzm0x219/vscode-github-markdown) | 其他 | TypeScript | 62 | 待确认 | VSCode 的 Markdown 渲染插件，特点是完全按照 GitHub 的 Markdown 效果进行渲染。（已迁移至 lzm0x219/vscode-github-markdown） | 235 |
| DartBook | [lindeer/dartbook](https://github.com/lindeer/dartbook) | 其他 | Dart | 61 | 待确认 | 作者重新实现的 GitBook，加快了 Markdown 的解析速度，并新增了一些功能。 | 283 |
| api-document | [liuanxin/api-document](https://github.com/liuanxin/api-document) | 其他 | 未知 | 61 | 待确认 | 一个 Java Spring 项目的文档处理器，可以自动生成文档。 | 46 |
| trash.sh | [qqAys/trash.sh](https://github.com/qqAys/trash.sh) | 其他 | Shell | 60 | 待确认 | rm 命令的简单替代品，提供一个删除文件的回收站。 | 305 |
| SERP Checker | [serping/serp-checker](https://github.com/serping/serp-checker) | 其他 | TypeScript | 59 | 待确认 | 一个比较谷歌在不同地区、不同语言下返回的搜索结果的工具，代码开源。（已归档） | 312 |
| Git Stats | [lixianmin/git.stats](https://github.com/lixianmin/git.stats) | 其他 | TypeScript | 57 | 待确认 | VS Code 插件，可视化查看团队成员的代码提交情况。 | 327 |
| spotify-now-playing-on-github | [flotwig/spotify-now-playing-on-github](https://github.com/flotwig/spotify-now-playing-on-github) | 其他 | TypeScript | 55 | 待确认 | 一个在 GitHub 头像上展示该用户正在收听的 Spotify 曲目的工具。 | 109 |
| Image Renamer | [Arman19941113/image-renamer](https://github.com/Arman19941113/image-renamer) | 其他 | TypeScript | 54 | 待确认 | 一个使用 EXIF 信息的图片文件批量改名工具，支持 macOS 和 Windows。（已归档） | 150 |
| WeChat-Channel | [nanbingxyz/wechat-channel](https://github.com/nanbingxyz/wechat-channel) | 其他 | TypeScript | 54 | 待确认 | 将微信接入为任意系统的统一消息通道 | 390 |
| Hugo Translator | [Rico00121/hugo-translator](https://github.com/Rico00121/hugo-translator) | 其他 | Python | 54 | 待确认 | 一个 Python 脚本，将 markdown 格式的中文 Hugo 博客帖子，翻译成英文。 | 340 |
| VCSLabel | [pxzxj/VCSLabel](https://github.com/pxzxj/VCSLabel) | 其他 | Java | 53 | 待确认 | 一款 Intellij IDEA 插件（也可用于WebStorm、PyCharm），显示每个文件的最后提交时间和提交人。 | 198 |
| snapdrop | [RobinLinus/snapdrop](https://github.com/RobinLinus/snapdrop) | 其他 | JavaScript | 53 | 待确认 | 一个开源的文件分享服务，使用 WebRTC 协议进行点对点传输。 | 85 |
| IBus LLM Pinyin Input | [volsifly/ibus_llm_pinyin_input](https://github.com/volsifly/ibus_llm_pinyin_input) | 其他 | Python | 50 | 待确认 | 基于 IBus 的 AI 拼音输入法，由大模型根据用户输入，给出中文候选词。 | 396 |
| Bob plugin MTranServer | [gray0128/bob-plugin-MTranServer](https://github.com/gray0128/bob-plugin-MTranServer) | 其他 | JavaScript | 49 | 否 | Bob（macOS 平台的翻译软件）的一个插件，引入本地翻译服务器 MTranServer。 | 342 |
| pi-auto-approval | [Europa2061/pi-auto-approval](https://github.com/Europa2061/pi-auto-approval) | 其他 | TypeScript | 47 | 待确认 | 编程代理 Pi agent 的插件，自动批准低风险的权限确认，高风险依然会交给用户确认。 | 404 |
| OpenAPI-RS | [baerwang/openapi-rs](https://github.com/baerwang/openapi-rs) | 其他 | Rust | 46 | 待确认 | 一个 Rust 的 OpenAPI 库，可以解析 API 的规格文件，并进行数据验证。 | 358 |
| Véspero | [tianrking/Vespero](https://github.com/tianrking/Vespero) | 其他 | Rust | 44 | 待确认 | 一个代理网关，将各种出口流量放到一个 Web 控制台下管理。 | 405 |
| curve-arrow | [YYsuni/curve-arrow](https://github.com/YYsuni/curve-arrow) | 其他 | TypeScript | 44 | 待确认 | 弧形箭头的 SVG 格式生成器。 | 395 |
| koa-mapper | [d-band/koa-mapper](https://github.com/d-band/koa-mapper) | 其他 | JavaScript | 40 | 待确认 | koa-router 模块的替代品。 | 52 |
| Flippy Lid | [huanglizhuo/Flappy.Lid](https://github.com/huanglizhuo/Flappy.Lid) | 其他 | Swift | 40 | 待确认 | 一个实验性软件，把 macbook 铰链开合作为输入，可以玩 Flippy Lid，也可以作为密码解锁。 | 381 |
| Xcode Proxy | [tianrking/xcode-proxy](https://github.com/tianrking/xcode-proxy) | 其他 | Python | 39 | 待确认 | 一个本地的基于 Python 的服务，让 Xcode 可以调用各种第三方 AI 服务。 | 386 |
| wtree | [FatDoge/wtree](https://github.com/FatDoge/wtree) | 其他 | TypeScript | 38 | 待确认 | git worktree 的图形化管理界面。 | 391 |
| gitlab-to-github | [wuuashen/gitlab-to-github](https://github.com/wuuashen/gitlab-to-github) | 其他 | Python | 38 | 待确认 | 一个 Python 脚本，一键将你的 GitLab 仓库全部迁移到 GitHub。 | 364 |
| Flutter4GitLab | [stefanJi/Flutter4GitLab](https://github.com/stefanJi/Flutter4GitLab) | 其他 | Dart | 34 | 待确认 | 一个 Flutter 实现的 GitLab 客户端，可以用作 Flutter 学习资源。 | 60 |
| HugeGraph | [hugegraph/hugegraph](https://github.com/hugegraph/hugegraph) | 其他 | Java | 29 | 否 | 百度安全团队研发的一款易用、高效、通用的开源图数据库系统， 具备完善的工具链组件，助力用户轻松构建基于图数据库之上的应用和产品。 典型应用场景包括深度关系探索、关联分析、路径... | 101 |
| GitStride | [zwyyy456/gitstride](https://github.com/zwyyy456/gitstride) | 其他 | Swift | 23 | 否 | iOS/macOS 应用，GitHub Projects 的客户端，用 GitHub Projects 来管理项目。 | 423 |
| vscode-eslint-disable | [lvjiaxuan/vscode-eslint-disable](https://github.com/lvjiaxuan/vscode-eslint-disable) | 其他 | TypeScript | 21 | 待确认 | VS Code 插件，当某行代码在 VS Code 里面显示不符合 ESlint 规则时，允许使用快捷键，将这个（或这些）规则禁止。 | 287 |
| AI 说图解图 | [ShurshanX/AI-Image-Description](https://github.com/ShurshanX/AI-Image-Description) | 其他 | TypeScript | 18 | 待确认 | 一个开源软件，生成上传图片的文字描述，基于 ERNIE 3.5 和 GEMINI-PRO-1.5 API。 | 299 |
| Certimate | [usual2970/certimate](https://github.com/usual2970/certimate) | 其他 | 未知 | 17 | 待确认 | 一个自搭建的开源平台，可以为自己的域名申请、部署、续期 SSL 证书，支持阿里云、腾讯云、七牛云等。 | 318 |
| kit | [cuishuang/kit](https://github.com/cuishuang/kit) | 其他 | PHP | 16 | 否 | 一个 PHP 小工具，用来列出 MySQL 数据库的表结构信息。 | 168 |
| Next QR Code Generator | [chromium-style-qrcode/next-qrcode-generator](https://github.com/chromium-style-qrcode/next-qrcode-generator) | 其他 | TypeScript | 13 | 待确认 | Firefox 浏览器的开源插件，为页面生成类似 Chrome 的二维码。（已归档） | 362 |
| irondb | [gruns/irondb](https://github.com/gruns/irondb) | 其他 | 未知 | 12 | 待确认 | irondb 是一个浏览器 key-value 储存的封装库，把 Cookies、IndexedDB、LocalStorage、SessionStorage 统一成一个接口。... | 30 |
| FontMagic | [leibnizli/fontmagic](https://github.com/leibnizli/fontmagic) | 其他 | 未知 | 1 | 待确认 | 字体工具软件，可以将字体文件的某个字形导出为 SVG 格式，还可以转化字体格式，支持 macOS 和 Windows。 | 290 |
| Copilot-GPT4-service | [aaamoon/copilot-gpt4-service](https://github.com/aaamoon/copilot-gpt4-service) | 其他 | 未知 | 未知 | 待确认 | 作者发现 Github Copilot Chat 的底层是调用 ChatGPT 接口，因此做了这个工具。 它可以将 ChatGPT 请求转换为 Github Copilot...（仓库因 ToS 被限制访问） | 285 |
| AskAITools | [askaitools/askaitools-community-edition](https://github.com/askaitools/askaitools-community-edition) | 其他 | 未知 | 未知 | 待确认 | 一个开源的 AI 应用搜索引擎，收入超过1万个应用。（仓库不可访问） | 310 |
| Astro Air Blog | [austin2035/astro-air-blog](https://github.com/austin2035/astro-air-blog) | 其他 | 未知 | 未知 | 待确认 | 一个基于 Astro 的静态博客生成器，查看 [Demo](astro.yufengbiji.com)。（仓库不可访问） | 245 |
| DarkDarkGo | [Bennington-Distributed-Systems-2017/DarkDarkGo](https://github.com/Bennington-Distributed-Systems-2017/DarkDarkGo) | 其他 | 未知 | 未知 | 待确认 | 开源的暗网搜索引擎工具。（仓库不可访问） | 74 |
| OpenToggl | [CorrectRoadH/OpenToggl](https://github.com/CorrectRoadH/OpenToggl) | 其他 | 未知 | 未知 | 待确认 | 开源的时间追踪工具，商业软件 Toggl 的替代品。（仓库因商标原因被限制访问） | 393 |
| XIAOJUSURVEY | [didi/xiaoju-survey](https://github.com/didi/xiaoju-survey) | 其他 | 未知 | 未知 | 否 | 一套开源的问卷系统，自带后端和前端，用于架设管理自己的问卷。（仓库不可访问） | 301 |
| ChatGPT Dingtalk | [eryajf/chatgpt-dingtalk](https://github.com/eryajf/chatgpt-dingtalk) | 其他 | 未知 | 未知 | 待确认 | 只需要简单几步配置，就能够将 ChatGPT 集成到钉钉群聊当中。用户需要有 OpenAI API 密钥。（仓库因 ToS 被限制访问） | 235 |
| ReactPress | [fecommunity/reactpress](https://github.com/fecommunity/reactpress) | 其他 | 未知 | 未知 | 待确认 | 一个基于 Next.js 的博客和 CMS 系统，查看 demo 站点。（仓库不可访问） | 325 |
| LockPass | [ftyszyx/lockpass](https://github.com/ftyszyx/lockpass) | 其他 | 未知 | 未知 | 待确认 | 作者模仿 1password，做了一个开源的密码管理器。（仓库不可访问） | 320 |
| Moodist | [geekyouth/moodist](https://github.com/geekyouth/moodist) | 其他 | 未知 | 未知 | 否 | 一个开源的 Docker 镜像文件，提供50多种背景声，比如风声、雨声、咖啡馆的声音。（仓库不可访问） | 288 |
| Lab62 | [harmankang/Lab62](https://github.com/harmankang/Lab62) | 其他 | 未知 | 未知 | 待确认 | 一个简单的人类可读的随机 ID 生成库。（仓库不可访问） | 29 |
| HoServer | [hello-react/HoServer](https://github.com/hello-react/HoServer) | 其他 | 未知 | 未知 | 待确认 | HoServer 是基于 Node.js Express 的 RESTful 接口服务和管理平台，一行代码实现增删改查所有接口，内置用户、权限等基本功能，可以缩短项目开发周期...（仓库不可访问） | 104 |
| Bondma | [HeroIsUseless/bondma](https://github.com/HeroIsUseless/bondma) | 其他 | 未知 | 未知 | 待确认 | 一个开源的多语言翻译管理平台，提供直观的 Web 界面。（仓库不可访问） | 343 |
| PureChat | [Hyk260/PureChat](https://github.com/Hyk260/PureChat) | 其他 | 未知 | 未知 | 待确认 | 开源的 AI 聊天应用，可以接入 OpenAI、Ollama、DeepSeek 等大模型，基于 Vue3 和 Vite5 开发。（仓库不可访问） | 345 |
| TinyCheck | [KasperskyLab/TinyCheck](https://github.com/KasperskyLab/TinyCheck) | 其他 | 未知 | 未知 | 待确认 | 卡巴斯基实验室的产品，一个移动通信网关，用来中介智能手机与外界的网络通信，看看手机到底发出什么请求。（仓库不可访问） | 138 |
| QR code designer | [kochrt/qr-designer](https://github.com/kochrt/qr-designer) | 其他 | 未知 | 未知 | 待确认 | 一个 Web 工具，用来设计二维码，可以嵌入各种文字和图形，另有一个类似工具。（仓库不可访问） | 300 |
| NotchDrop | [Lakr233/NotchDrop](https://github.com/Lakr233/NotchDrop) | 其他 | 未知 | 未知 | 待确认 | 一个开源工具，将 MacBook 刘海变成一个文件传输和暂存区域。（仓库不可访问） | 313 |
| PlayCover | [Letscoder/PlayCover](https://github.com/Letscoder/PlayCover) | 其他 | 未知 | 未知 | 否 | 在 M1 架构的 MacBook 上运行 iOS App 时，这个开源工具可以让鼠标和键盘支持 iOS App。（仓库不可访问） | 174 |
| faker.js | [Marak/faker.js](https://github.com/Marak/faker.js) | 其他 | 未知 | 未知 | 待确认 | 根据你的需要，生成各种假数据，比如姓名、地址等，支持生成中文数据。（仓库不可访问） | 134 |
| interview-schedule | [Mayandev/interview-schedule](https://github.com/Mayandev/interview-schedule) | 其他 | 未知 | 未知 | 待确认 | 作者开发这个项目，用来管理自己的秋招面试日程，使用 GitHub Action 从谷歌日历获取数据，同步到 GitHub 仓库的 issue 和 README。（仓库不可访问） | 171 |
| daze | [mohanson/daze](https://github.com/mohanson/daze) | 其他 | 未知 | 未知 | 待确认 | 强制 TCP 连接经过本地端口的工具。（仓库不可访问） | 14 |
| Rin | [OXeu/rin](https://github.com/OXeu/rin) | 其他 | TypeScript | 0 | 待确认 | 一个基于 Cloudflare Pages + Workers + D1 + R2 全家桶的博客项目，参见 demo。 | 303 |
| PasteBar | [PasteBar/PasteBarApp](https://github.com/PasteBar/PasteBarApp) | 其他 | 未知 | 未知 | 待确认 | 管理 Mac 和 Windows 剪贴板的免费开源工具。（仓库不可访问） | 313、325 |
| php-lisp | [php-lisp/php-lisp](https://github.com/php-lisp/php-lisp) | 其他 | 未知 | 未知 | 待确认 | 一个使用 PHP 写的 Lisp 代码解释器。（仓库不可访问） | 51 |
| Ryujinx | [Ryujinx/Ryujinx](https://github.com/Ryujinx/Ryujinx) | 其他 | 未知 | 未知 | 待确认 | 一个任天堂 Switch 游戏机模拟器，可以在 Windows 上玩 Switch 游戏。（仓库不可访问） | 152 |
| Stable Diffusion | [Stability-AI/stablediffusion](https://github.com/Stability-AI/stablediffusion) | 其他 | 未知 | 未知 | 待确认 | 这是眼下最热门的 AI 作图模型，本周发布了2.0版。图片质量得到了提高，性能进行了优化。更重要的是，它只需要一个 GPU，家用 PC 就能运行。（仓库不可访问） | 232 |
| OpenFLOW | [stan-smith/OpenFLOW](https://github.com/stan-smith/OpenFLOW) | 其他 | 未知 | 未知 | 待确认 | 绘制网络基础设施图的开源工具。（仓库不可访问） | 355 |
| userrecon | [thelinuxchoice/userrecon](https://github.com/thelinuxchoice/userrecon) | 其他 | 未知 | 未知 | 待确认 | 一次查询75个社交媒体，看看某个用户名是否还未注册。（仓库不可访问） | 65 |
| wechat-rs-sdk | [tianrking/weixin-agent-rs](https://github.com/tianrking/weixin-agent-rs) | 其他 | 未知 | 未知 | 待确认 | 暂无简介（仓库不可访问） | 390 |
| gavatar | [viveketic/gavatar](https://github.com/viveketic/gavatar) | 其他 | 未知 | 未知 | 待确认 | 生成类似 GitHub 用户头像的开源工具。（仓库不可访问） | 76 |
| KeepChatGPT | [xcanwin/KeepChatGPT](https://github.com/xcanwin/KeepChatGPT) | 其他 | 未知 | 未知 | 待确认 | 一款油猴脚本，为 ChatGPT 页面增强功能。（仓库不可访问） | 302 |
| Inke | [yesmore/inke](https://github.com/yesmore/inke) | 其他 | 未知 | 未知 | 待确认 | Notion 风格的开源 Web 笔记本，集成了 AI 自动补全（需要 OpenAI Key）。（仓库不可访问） | 273 |
| Zulip | [zulip/zulip](https://github.com/zulip/zulip) | 其他 | 未知 | 未知 | 待确认 | 一个开源的群聊软件，有服务端和各种平台的客户端。（仓库不可访问） | 311 |

