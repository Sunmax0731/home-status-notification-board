export const productProfile = {
  "repo": "home-status-notification-board",
  "title": "家庭内ステータス・通知・掲示板",
  "domain": "IoT",
  "version": "0.1.0-alpha.1",
  "rank": 48,
  "tier": "P2",
  "score": 56,
  "publicTarget": "GitHub Release / 自宅LAN",
  "overview": "机上端末、通知ハブ、電子ペーパー、家族向け掲示板で、予定、買い物、通知、機器状態、作業看板を表示する。",
  "problem": "家庭内の予定や機器状態が個人端末や管理画面に分かれ、家族や作業中の自分が確認しづらい。",
  "differentiation": "家庭内LANで読める簡潔な表示を前提に、通知と掲示を同じ端末群へ出す。",
  "modules": [
    "src/core",
    "src/validators",
    "src/report",
    "src/review-model",
    "src/cli",
    "app",
    "src/simulator",
    "src/device-adapter",
    "src/host-adapter"
  ],
  "manualTestStatus": "not-run",
  "qcdsGrades": {
    "Quality": "S-",
    "Cost": "A+",
    "Delivery": "A+",
    "Satisfaction": "S-"
  },
  "securityBoundaries": [
    "実機なしで検証できるようsample telemetry、mock device、dry-run CLI、Web dashboardに閉じる。",
    "家庭LAN公開時は認証、端末allowlist、危険操作の二段階確認、ログ、復旧手順を必須にする。",
    "カメラ、ファイル、MQTT、自動化、バックアップ、OCR、音声/RSS保存は読み取り、匿名サンプル、dry-runを既定にする。"
  ]
};
