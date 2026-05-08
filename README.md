# home-status-notification-board

家庭内ステータス・通知・掲示板 の closed alpha prototype。机上端末、通知ハブ、電子ペーパー、家族向け掲示板で、予定、買い物、通知、機器状態、作業看板を表示する。

## Status

- Version: 0.1.0-alpha.1
- Rank: 48 / P2 / Score 56
- Domain: IoT
- Public target: GitHub Release / 自宅LAN
- Manual testing: not run by Codex

## Included

- LAN simulator, mock device, CLI, and web dashboard
- core / validators / report / review-model / CLI / UI の責務分割
- happy-path、missing-required、warning、mixed-batch の代表suite
- QCDS、security/privacy、release evidence、docs ZIP

## Commands

```powershell
npm test
npm run serve -- --port 4173
```

Open `http://localhost:4173/app/` for the closed alpha UI.
