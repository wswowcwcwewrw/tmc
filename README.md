# タイムマシーンカンパニー｜公式サイト リニューアル版

東京・埼玉・神奈川でフリーマーケット・マルシェ・ハンドメイドマーケットを企画・運営する「タイムマシーンカンパニー」の公式Webサイトです。

## 🎯 プロジェクト概要

- **目的**: 既存サイト(tmc-dx.org)の全面リニューアル
- **ターゲット**: 若年層にも刺さるモダンデザイン
- **技術**: HTML5 + CSS3 + Vanilla JS（フレームワーク不使用）
- **レスポンシブ**: モバイルファースト設計

## 🎨 デザインコンセプト

- **スタイル**: ミニマル × ボールドタイポグラフィ × マイクロアニメーション
- **カラー**: ライトベージュ背景 × ダークテキスト × グリーンアクセント
- **UI要素**: Bento Grid, Glassmorphism Header, Scroll Reveal, Marquee
- **フォント**: Noto Sans JP + Zen Maru Gothic + JetBrains Mono

## 📄 ページ構成

| ファイル | パス | 内容 |
|---|---|---|
| `index.html` | `/` | トップページ（ヒーロー・今週のイベント・特徴・会場・お知らせ・CTA・SNS・連絡先） |
| `calendar.html` | `/calendar.html` | イベントカレンダー（月間カレンダー・今後のイベント一覧） |
| `list.html` | `/list.html` | 会場一覧（東京・埼玉・神奈川エリア別） |
| `about.html` | `/about.html` | 私たちについて（理念・3R・取り組み） |
| `qanda.html` | `/qanda.html` | よくある質問（来場者向け・出店者向けFAQ） |
| `regulation.html` | `/regulation.html` | 出店のルール（出店規約・禁止品・注意事項） |
| `contact.html` | `/contact.html` | お問い合わせ（電話・メール・LINE・フォーム） |

## 📁 ファイル構成

```
/
├── index.html
├── calendar.html
├── list.html
├── about.html
├── qanda.html
├── regulation.html
├── contact.html
├── css/
│   └── style.css          # メインCSS（モバイルファースト・レスポンシブ）
├── js/
│   └── main.js            # メインJS（ナビ・アニメーション・カレンダー・フォーム）
└── README.md
```

## ✅ 実装済み機能

- [x] **レスポンシブデザイン**（モバイル・タブレット・デスクトップ）
- [x] **ハンバーガーメニュー**（モバイル時）
- [x] **スクロールアニメーション**（Intersection Observer）
- [x] **パララックスヒーロー**
- [x] **Bento Grid レイアウト**（特徴セクション）
- [x] **会場マーキー**（無限ループスクロール）
- [x] **インタラクティブカレンダー**（月送り対応・イベント表示）
- [x] **FAQアコーディオン**
- [x] **お問い合わせフォーム**（クライアントサイドバリデーション）
- [x] **LINE友だち追加フローティングボタン**
- [x] **Back to Top ボタン**
- [x] **SEO最適化**（meta, OGP, Schema.org, セマンティックHTML）
- [x] **アクセシビリティ対応**（aria-label, alt, keyboard nav）
- [x] **トースト通知**（フォーム送信時）

## 🔧 外部リソース

- **Google Fonts**: Noto Sans JP, Zen Maru Gothic, JetBrains Mono
- **Font Awesome 6.5**: アイコン
- **外部ライブラリ不使用**: jQuery等は使用せず、Vanilla JSのみ

## 🚀 旧サイトからの改善点

| 項目 | 旧サイト | 新サイト |
|---|---|---|
| レスポンシブ | ❌ width:700px固定 | ✅ モバイルファースト |
| HTML | font/center等非推奨タグ | セマンティックHTML5 |
| CSS | 固定px, 画像ベースUI | CSS Grid/Flexbox, CSS変数 |
| JS | jQuery 1.7.2 | Vanilla JS (ES6+) |
| SEO | 見出し階層崩壊 | Schema.org, 正しい階層 |
| パフォーマンス | キャッシュ無効化, 不要SDK多数 | 軽量, lazy loading |
| デザイン | 2010年代風 | 2026年最新トレンド |
| ナビ | 画像ベース | テキスト+アイコン |
| 問い合わせ | 外部ドメイン遷移 | サイト内統合 |

## 📌 未実装・推奨拡張

- [ ] **実際のイベントデータのAPI連携**（現在はハードコード）
- [ ] **画像の本番差し替え**（現在はAI生成の仮画像）
- [ ] **Google Analytics設定**（GA4タグの再設置）
- [ ] **お問い合わせフォームのバックエンド連携**（現在はフロントのみ）
- [ ] **Instagram埋め込み**（公式API or SnapWidget復旧）
- [ ] **イベント詳細ページ**（各イベントの個別ページ）
- [ ] **出店者マイページ**（予約管理・履歴）
- [ ] **多言語対応**（英語・中国語）
- [ ] **PWA対応**（オフラインキャッシュ）

## 📞 連絡先情報

- **電話**: 050-3196-4460（自動音声）/ 090-4000-3300（当日）
- **メール**: info@tmc-dx.com
- **LINE**: @tmc09040003300
- **サイト**: https://tmc-dx.org / https://tmc-dx.com / https://tmc-dx.art
