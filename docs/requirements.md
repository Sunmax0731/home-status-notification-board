# 要件定義

- Repo: `home-status-notification-board`
- Domain: IoT
- Rank: 48 / P2 / Score 56
- Idea No: 1
- アイデア名: 家庭内ステータス・通知・掲示板
- 公開先: GitHub Release / 自宅LAN
- Version: 0.1.0-alpha.1

## 背景
机上端末、通知ハブ、電子ペーパー、家族向け掲示板で、予定、買い物、通知、機器状態、作業看板を表示する。

## 課題
家庭内の予定や機器状態が個人端末や管理画面に分かれ、家族や作業中の自分が確認しづらい。

## closed alpha要件
- LAN simulator, mock device, CLI, and web dashboardとして実機や本番外部サービスなしで代表フローを確認できる。
- `samples/representative-suite.json`で4代表シナリオを自動検証する。
- MVPだけで止めず、UI/UX、責務分割、運用、配布準備まで整備する。
- 手動テスト未実施を明記し、QCDS最高評価はS-に制限する。
