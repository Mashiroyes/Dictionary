# 词典默认设置与个人偏好

服务端可选文件 `dictionary-defaults.json` 以词典 ID 为键，每项可指定 `default_enabled`（布尔）、`default_pinned`（布尔）、`default_order`（数字）。未配置时分别为 true、false、数据库 priority。示例：

```json
{"daijisen":{"default_enabled":true,"default_pinned":true,"default_order":10}}
```

文件由管理员维护，修改后列表接口下次请求即可生效；普通用户操作不会修改此文件。`DICT_DEFAULTS_FILE` 环境变量可指定其他可读路径。查询接口只依据请求的 `dicts` 参数过滤。

浏览器 `dict_user_prefs_v1` 只记录与默认值不同的 enabled、disabled、pinned、unpinned，以及用户调整后的 customOrder。新词典按服务端默认值加入，已删除 ID 在合并时过滤。首次加载会迁移旧的 `dict-selection-v1` 和 `dict-pins-v1`。恢复默认会删除本地偏好。

当前正式站点直接使用 `public/dictionary.js`，其内容与旧的 `frontend/dictionary-component.js` 不同步；不要直接用旧源码重建覆盖线上版本。此次变更的基线和恢复文件位于 `/opt/mashiro-dict/pin-image-backup-20261211-174543`，对应补丁脚本保存在 `scripts/dict-pin-patch.py`、`scripts/dict-prefs-patch.py` 和 `scripts/dict-image-fix.py`；脚本有基线断言，不能重复执行。更新静态文件后需变更 `public/index.html` 中的版本参数以绕过长期缓存。
