# Claude 翻訳アプリケーション

Claude APIを使用したシンプルで高精度な翻訳アプリケーションです。

## 特徴

- 🌐 **多言語対応**: 日本語、英語、中国語、韓国語など10言語以上に対応
- 🤖 **高精度翻訳**: Claude Sonnet 4.5による自然で流暢な翻訳
- 🎨 **モダンなUI**: レスポンシブデザインで快適な操作
- ⚡ **リアルタイム処理**: 素早い翻訳レスポンス
- 📋 **簡単コピー**: ワンクリックで翻訳結果をコピー

## 対応言語

- 日本語
- 英語
- 中国語
- 韓国語
- スペイン語
- フランス語
- ドイツ語
- イタリア語
- ポルトガル語
- ロシア語

## セットアップ手順

### 1. リポジトリのクローン

```bash
git clone <repository-url>
cd claude-translator
```

### 2. 依存関係のインストール

```bash
npm install
```

### 3. 環境変数の設定

`.env`ファイルを作成し、Claude APIキーを設定します：

```bash
cp .env.example .env
```

`.env`ファイルを編集：

```
ANTHROPIC_API_KEY=your_actual_api_key_here
PORT=3000
```

**APIキーの取得方法:**
1. [Anthropic Console](https://console.anthropic.com/)にアクセス
2. アカウントを作成またはログイン
3. API Keysセクションで新しいキーを生成
4. 生成されたキーを`.env`ファイルに貼り付け

### 4. サーバーの起動

開発モード（自動リロード）:
```bash
npm run dev
```

本番モード:
```bash
npm start
```

サーバーが起動したら、ブラウザで以下にアクセス:
```
http://localhost:3000
```

## 使い方

### 基本的な使い方

1. **テキスト入力**: 左側のテキストエリアに翻訳したいテキストを入力
2. **言語選択**: 翻訳元と翻訳先の言語を選択
3. **翻訳実行**: 「翻訳する」ボタンをクリック
4. **結果確認**: 右側に翻訳結果が表示されます

### 便利な機能

- **言語入れ替え**: 中央の⇄ボタンで翻訳元と翻訳先を入れ替え
- **結果コピー**: 「📋 コピー」ボタンで翻訳結果をクリップボードにコピー
- **サンプルテキスト**: 下部のサンプルボタンで動作を試せます
- **キーボードショートカット**: Enterキーで翻訳実行（Shift+Enterで改行）

## API仕様

### POST /api/translate

翻訳リクエストを処理します。

**リクエスト:**
```json
{
  "text": "翻訳するテキスト",
  "sourceLang": "日本語",
  "targetLang": "英語"
}
```

**レスポンス（成功）:**
```json
{
  "success": true,
  "originalText": "翻訳するテキスト",
  "translatedText": "Text to translate",
  "sourceLang": "日本語",
  "targetLang": "英語"
}
```

**レスポンス（エラー）:**
```json
{
  "error": "エラーメッセージ"
}
```

### GET /api/health

サーバーのヘルスチェック。

**レスポンス:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## プロジェクト構成

```
claude-translator/
├── server.js              # Expressサーバー
├── package.json           # 依存関係
├── .env.example          # 環境変数のサンプル
├── .env                  # 環境変数（要作成）
├── README.md             # このファイル
└── public/               # 静的ファイル
    ├── index.html        # メインHTML
    ├── style.css         # スタイルシート
    └── app.js            # クライアントサイドJS
```

## トラブルシューティング

### サーバーが起動しない

- Node.jsがインストールされているか確認: `node --version`
- 依存関係が正しくインストールされているか確認: `npm install`
- ポート3000が使用されていないか確認

### 翻訳が実行されない

- `.env`ファイルにAPIキーが正しく設定されているか確認
- APIキーが有効か確認（[Anthropic Console](https://console.anthropic.com/)で確認）
- ブラウザのコンソールでエラーメッセージを確認

### API認証エラー

```
API認証エラー: APIキーを確認してください
```

→ `.env`ファイルの`ANTHROPIC_API_KEY`を確認してください

### レート制限エラー

```
レート制限エラー: しばらく待ってから再試行してください
```

→ APIの使用量制限に達しています。しばらく待ってから再試行してください

## 技術スタック

- **バックエンド**: Node.js + Express
- **API**: Anthropic Claude API (Sonnet 4.5)
- **フロントエンド**: Vanilla JavaScript + HTML5 + CSS3
- **スタイリング**: カスタムCSS（レスポンシブデザイン）

## ライセンス

MIT License

## サポート

問題が発生した場合は、Issueを作成してください。

---

Powered by [Claude API](https://www.anthropic.com/) | Made with ❤️
