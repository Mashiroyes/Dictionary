# Plan 英日词典

使用离线构建的 SQLite 与资源目录，FastAPI 查询，前端在 Shadow DOM 中展示词典内容。`dict.mashiroyes.xyz` 为公开查词站，不转发 Plan 的其他接口。Plan 主站没有词典页面或词典导航。词典内容及数据不要放入公开代码仓库。

当前部署中《广辞苑》的 JPEG 从私有 Cloudflare R2 桶中的原始 MDD 按压缩块读取，其余 CSS、字体、图标及词条数据库仍在服务器本地。资源索引位于 `/opt/mashiro-dict/indexes/kojien-mdd-index.sqlite3`，同目录保留原始 JPEG 校验清单；`/opt/mashiro-dict/cache/kojien` 为可再生缓存，上限约 128 MiB（另有最多 16 MiB 的进程内缓存）。服务通过 systemd `LoadCredential` 安全读取 `/etc/mashiro-dict/r2.json`，不要把该文件或其内容提交代码库。不要删除 R2 中 `prototype/kojien/kojien-9687b4df.mdd`，除非先恢复本地资源或完成迁移；R2 不可用时未缓存的 JPEG 会暂时无法加载，词条文本、样式与其他词典不受影响。用户本机的原始 MDD 保留不变。

如需恢复服务器本地 JPEG，以 root 运行 `/opt/mashiro-dict/app/scripts/restore_kojien_local.py`；它会从 R2 下载 MDD，校验整个文件的 SHA-256 和每张图片后才放回资源目录。恢复时需要大约 600 MB 临时空闲空间。随后可禁用 `/etc/systemd/system/mashiro-dict.service.d/r2-kojien.conf` 并重启服务。账户密钥、R2 数据和服务器索引应各自保留安全备份；Cloudflare 用量超出免费额度会产生费用。

迁移实验与验证脚本位于 `scripts/build_mdd_range_index.py`、`scripts/benchmark_r2_mdd.py` 和 `scripts/verify_kojien_local_assets.py`。当前格式专门验证了《广辞苑》使用的 MDict v2 zlib 块；不要假定其他版本、加密方式或其他词典均可直接复用。替换 MDD 时必须重新生成索引、核验数据并使用新对象路径，不能覆盖原对象后沿用旧缓存。

其他词典的大型图片和音频可使用 `scripts/build_r2_asset_pack.py` 打包并通过 `scripts/upload_r2_asset_pack.py` 上传；每个资源的偏移和 SHA-256 保存在 `/opt/mashiro-dict/indexes/packed/`。CSS、字体和小图标留在服务器；`/opt/mashiro-dict/cache/packed` 是上限约 128 MiB 的可再生缓存。确认线上资源及 Range 读取通过后，再用 `scripts/migrate_packed_assets.py` 暂存和清理本地副本。需要恢复时，以 root 运行 `python3 /opt/mashiro-dict/app/scripts/restore_packed_assets.py <词典ID>`，该脚本检查远程对象和所有资源的 SHA-256；恢复期间需要额外空间放下载的完整包。索引、凭据以及 R2 对象均需安全保存，未缓存资源在 R2 故障时可能不可用。

## 构建

准备 Python 3.12、Node.js、ffmpeg：Debian/Ubuntu 可安装 `python3 python3-venv python3-pip ffmpeg`，Windows 可安装 Python 与 ffmpeg 并加入 PATH。创建虚拟环境并执行 `python -m pip install -r requirements.txt`。复制 `dicts.example.json` 为 `dicts.json`，根据实际文件位置填写 MDX、MDD 和资源目录；路径相对配置文件，也允许绝对路径。

```sh
python scripts/build_dicts.py --config dicts.json --output data/new-release
```

使用新的空目录构建，构建完成产生 `READY` 文件。源 MDX/MDD 不会被复制到输出；释义按需压缩但查询时自动解压，SPX 使用 ffmpeg 转成 32 kbps 单声道 MP3。资源路径拒绝目录穿越。不要上传构建失败或缺少 `READY` 的目录。

本机查词服务：`DICT_DATA_DIR=data/new-release DICT_AUTH_TOKEN=your-secret uvicorn dict_server:app --host 127.0.0.1 --port 18742`；请求通过 `Authorization: Bearer your-secret` 或 `dict_token` Cookie 鉴权。本机调试也可仅在受信任的 loopback 代理后设置 `DICT_TRUST_AUTHENTICATED_PROXY=1`。此模式信任本机进程，不可绑定公网。安装测试依赖后使用 `python -m pytest -q`；测试使用临时 SQLite 数据，不需要真实词典。

## 部署

把输出目录放到 `/opt/mashiro-dict/releases/<release>` 并将 `current` 指向它，部署 `dict_server.py`、`frontend`，安装 Python 依赖，使用 `deploy/mashiro-dict.service` 启动仅监听 127.0.0.1 的服务。`deploy/dict-http.conf` 和 `deploy/dict-https.conf` 为独立公开域名配置；`deploy/nginx-plan-navigation.conf` 仅保留 Plan 原有导航顺序调整，不接入词典。生产环境请先申请 TLS 证书、`nginx -t`，再平滑重载。公共词典 API 的查询和资源有 Nginx 限流；robots.txt 只表达爬虫指令，不是访问控制。服务更新前保留旧程序、SQLite 和 Nginx 配置以便回滚。

Plan 使用 React、shadcn/ui、Tailwind 的现有构建产物；`scripts/patch_plan_navigation.py` 严格验证线上捕获的基线后调整顺序，不能盲目覆盖较新的线上文件。独立站的 UI 组件维护在 `frontend/ui-components.js`，使用 shadcn/ui 的 Radix、Slot 和变体模式，配合项目自己的 CSS；使用 `npm ci` 后运行 `node scripts/build_standalone.cjs` 构建。词典 HTML 不执行脚本，外部资源被阻止，因而部分依赖脚本的词典样式或互动可能无法完整还原。CSS 与图片音频必须随实际词典测试。

## 独立词典站构建与个人笔记

独立站的当前应用源码为 `frontend/dictionary-live-source.js`；`frontend/vendor-snapshot.js` 是从 2026-12-11 线上已验证构建中保留的第三方依赖快照。`frontend/dictionary-component.js` 为旧版集成页面代码，不是独立站构建入口，不得用它直接覆盖独立站。`frontend/live.css` 为独立站既有样式，个人笔记代码和样式分别位于 `frontend/word-notes.mjs`、`frontend/notes-ui.jsx`、`frontend/notes.css`。

在项目目录执行 `node scripts/build_standalone.cjs`，输出到 `deploy/public`，并从 JS 与 CSS 内容生成版本参数。运行 `node --test tests/word-notes.test.mjs` 和 `pytest -q tests`；部署前比对线上文件，保留备份并测试线上查询、字号、筛选、置顶及划词。线上 Nginx 对 `dictionary.js` 和 `dictionary.css` 使用 `no-cache`，避免非内容哈希 URL 被长期缓存。不要将旧 `deploy/public` 单独覆盖线上。

个人笔记仅存储在浏览器 `dict_word_notes_v1`。查询次数与个人偏好仍分别使用 `dict_lookup_counts_v1` 和 `dict_user_prefs_v1`；不会发送到服务端。清理浏览器数据会删除个人笔记，请通过“笔记”中的 JSON 导出和导入合并进行迁移。Anki TSV 有词头与正文两列。词形关联同时使用非精确匹配结果中的可读词头和可读 resolved_key，过滤纯数字内部标识；不同词典的词头形式可能不同。
