// DOM要素の取得
const sourceText = document.getElementById('sourceText');
const sourceLang = document.getElementById('sourceLang');
const targetLang = document.getElementById('targetLang');
const translateBtn = document.getElementById('translateBtn');
const swapBtn = document.getElementById('swapBtn');
const translatedText = document.getElementById('translatedText');
const copyBtn = document.getElementById('copyBtn');
const errorMessage = document.getElementById('errorMessage');
const charCount = document.getElementById('charCount');
const exampleButtons = document.querySelectorAll('.example-btn');

// API設定
const API_BASE_URL = window.location.origin;

// 文字数カウントの更新
sourceText.addEventListener('input', () => {
    charCount.textContent = sourceText.value.length;
});

// 言語の入れ替え
swapBtn.addEventListener('click', () => {
    const tempLang = sourceLang.value;
    sourceLang.value = targetLang.value;
    targetLang.value = tempLang;

    // テキストも入れ替え（翻訳結果がある場合）
    const currentTranslation = translatedText.textContent;
    if (currentTranslation && !translatedText.classList.contains('empty')) {
        sourceText.value = currentTranslation;
        translatedText.textContent = '翻訳結果がここに表示されます';
        translatedText.classList.add('empty');
        copyBtn.style.display = 'none';
        charCount.textContent = currentTranslation.length;
    }
});

// エラーメッセージの表示
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}

// ローディング状態の切り替え
function setLoading(isLoading) {
    const btnText = translateBtn.querySelector('.btn-text');
    const btnLoading = translateBtn.querySelector('.btn-loading');
    
    if (isLoading) {
        btnText.style.display = 'none';
        btnLoading.style.display = 'flex';
        translateBtn.disabled = true;
    } else {
        btnText.style.display = 'block';
        btnLoading.style.display = 'none';
        translateBtn.disabled = false;
    }
}

// 翻訳実行
async function translate() {
    const text = sourceText.value.trim();
    const source = sourceLang.value;
    const target = targetLang.value;

    // バリデーション
    if (!text) {
        showError('翻訳するテキストを入力してください');
        return;
    }

    if (source === target) {
        showError('翻訳元と翻訳先の言語が同じです');
        return;
    }

    // ローディング開始
    setLoading(true);
    translatedText.textContent = '翻訳中...';
    translatedText.classList.add('empty');
    copyBtn.style.display = 'none';

    try {
        const response = await fetch(`${API_BASE_URL}/api/translate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text,
                sourceLang: source,
                targetLang: target
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || '翻訳に失敗しました');
        }

        // 翻訳結果の表示
        translatedText.textContent = data.translatedText;
        translatedText.classList.remove('empty');
        copyBtn.style.display = 'block';

    } catch (error) {
        console.error('Translation error:', error);
        showError(error.message || '翻訳中にエラーが発生しました');
        translatedText.textContent = '翻訳結果がここに表示されます';
        translatedText.classList.add('empty');
    } finally {
        setLoading(false);
    }
}

// 翻訳ボタンのクリック
translateBtn.addEventListener('click', translate);

// Enterキーで翻訳（Shift+Enterで改行）
sourceText.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        translate();
    }
});

// コピーボタン
copyBtn.addEventListener('click', async () => {
    const text = translatedText.textContent;
    
    try {
        await navigator.clipboard.writeText(text);
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ コピーしました';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    } catch (error) {
        console.error('Copy error:', error);
        showError('コピーに失敗しました');
    }
});

// サンプルテキストボタン
exampleButtons.forEach(button => {
    button.addEventListener('click', () => {
        const text = button.dataset.text;
        const source = button.dataset.source;
        const target = button.dataset.target;

        sourceText.value = text;
        sourceLang.value = source;
        targetLang.value = target;
        charCount.textContent = text.length;

        // 自動的に翻訳を実行
        translate();
    });
});

// ページ読み込み時の初期化
document.addEventListener('DOMContentLoaded', () => {
    console.log('Translation app loaded');
    translatedText.classList.add('empty');
});
