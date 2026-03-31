const express = require('express');
const cors = require('cors');
const Anthropic = require('@anthropic-ai/sdk');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Claude APIクライアントの初期化
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// 翻訳エンドポイント
app.post('/api/translate', async (req, res) => {
  try {
    const { text, sourceLang, targetLang } = req.body;

    // バリデーション
    if (!text || !sourceLang || !targetLang) {
      return res.status(400).json({
        error: 'テキスト、翻訳元言語、翻訳先言語をすべて指定してください'
      });
    }

    if (text.trim().length === 0) {
      return res.status(400).json({
        error: '翻訳するテキストを入力してください'
      });
    }

    // 翻訳プロンプトの構築（高精度化）
    const prompt = `あなたはプロフェッショナルな翻訳者です。以下のテキストを${sourceLang}から${targetLang}に正確に翻訳してください。

翻訳する際の注意点:
- 原文のニュアンスと意味を正確に保持する
- 自然で流暢な${targetLang}にする
- 文化的な違いを考慮する
- 専門用語は適切に翻訳する
- 翻訳結果のみを出力し、説明や注釈は不要

原文:
${text}

翻訳:`;

    // Claude APIを呼び出し
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    });

    // 翻訳結果を抽出
    const translatedText = message.content[0].text.trim();

    res.json({
      success: true,
      originalText: text,
      translatedText: translatedText,
      sourceLang: sourceLang,
      targetLang: targetLang
    });

  } catch (error) {
    console.error('Translation error:', error);
    
    // エラーレスポンス
    if (error.status === 401) {
      return res.status(401).json({
        error: 'API認証エラー: APIキーを確認してください'
      });
    }
    
    if (error.status === 429) {
      return res.status(429).json({
        error: 'レート制限エラー: しばらく待ってから再試行してください'
      });
    }

    res.status(500).json({
      error: '翻訳中にエラーが発生しました',
      details: error.message
    });
  }
});

// ヘルスチェックエンドポイント
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

// サーバー起動
app.listen(PORT, () => {
  console.log(`🚀 Translation server is running on http://localhost:${PORT}`);
  console.log(`📝 API endpoint: http://localhost:${PORT}/api/translate`);
  
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn('⚠️  Warning: ANTHROPIC_API_KEY is not set in .env file');
  }
});
