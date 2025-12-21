* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
    touch-action: manipulation;
}

html {
    width: 100%;
    height: 100%;
    overflow: hidden;
    position: fixed;
    /* iOS Safari のバウンススクロール防止 */
    overscroll-behavior: none;
    -webkit-overflow-scrolling: touch;
}

body {
    font-family: 'Arial', sans-serif;
    background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%);
    color: #fff;
    overflow: hidden;
    height: 100vh;
    height: 100dvh; /* 動的ビューポート高さ */
    width: 100vw;
    width: 100dvw; /* 動的ビューポート幅 */
    display: flex;
    justify-content: center;
    align-items: center;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    /* iOS Safe Area 対応 */
    padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
    /* 画面見切れ防止 */
    min-width: 100%;
    min-height: 100%;
    max-width: 100%;
    max-height: 100%;
}

.screen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    width: 100dvw;
    height: 100%;
    height: 100dvh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 20px;
    padding: max(20px, env(safe-area-inset-top)) max(20px, env(safe-area-inset-right)) max(20px, env(safe-area-inset-bottom)) max(20px, env(safe-area-inset-left));
    background: rgba(0, 0, 0, 0.95);
    z-index: 1000;
    overflow: hidden;
    /* 画面見切れ防止 */
    box-sizing: border-box;
    max-width: 100vw;
    max-height: 100vh;
}

.hidden {
    display: none !important;
}

h1 {
    font-size: 2.5rem;
    margin-bottom: 20px;
    text-shadow: 2px 2px 8px rgba(255, 0, 0, 0.5);
    color: #ff4444;
}

h2 {
    font-size: 2rem;
    margin-bottom: 20px;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

p {
    font-size: 1.2rem;
    margin-bottom: 15px;
    text-align: center;
}

.btn {
    padding: 15px 40px;
    font-size: 1.3rem;
    font-weight: bold;
    color: #fff;
    background: linear-gradient(135deg, #c0392b 0%, #8b0000 100%);
    border: none;
    border-radius: 10px;
    cursor: pointer;
    margin: 10px;
    transition: transform 0.1s ease-out, box-shadow 0.1s ease-out, background 0.1s ease-out;
    box-shadow: 0 4px 15px rgba(192, 57, 43, 0.6);
    /* iOS タッチ最適化 */
    -webkit-tap-highlight-color: rgba(192, 57, 43, 0.3);
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
    /* ダブルタップ防止 */
    pointer-events: auto;
    position: relative;
    /* ボタンの打感強化 */
    will-change: transform;
}

.btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(192, 57, 43, 0.8);
}

.btn:active {
    transform: translateY(1px) scale(0.98);
    box-shadow: 0 2px 8px rgba(192, 57, 43, 0.9);
    background: linear-gradient(135deg, #8b0000 0%, #5a0000 100%);
}

/* タッチデバイスでのホバー効果を無効化 */
@media (hover: none) and (pointer: coarse) {
    .btn:hover {
        transform: none;
        box-shadow: 0 4px 15px rgba(192, 57, 43, 0.6);
    }
}

.btn-secondary {
    background: linear-gradient(135deg, #6b6b6b 0%, #4a4a4a 100%);
    box-shadow: 0 4px 15px rgba(107, 107, 107, 0.4);
}

.key-display {
    display: inline-block;
    background: #c0392b;
    color: #fff;
    padding: 5px 12px;
    border-radius: 5px;
    font-weight: bold;
    margin: 0 5px;
    border: 2px solid #fff;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.3);
}

.key-label {
    display: inline-block;
    background: rgba(255, 255, 255, 0.2);
    padding: 2px 6px;
    border-radius: 3px;
    font-size: 0.8em;
    margin-left: 3px;
}

.tutorial-content {
    max-width: 600px;
    background: rgba(255, 255, 255, 0.1);
    padding: 30px;
    border-radius: 15px;
    margin-bottom: 20px;
}

.tutorial-content p {
    text-align: left;
    margin-bottom: 20px;
    line-height: 1.8;
}

.tutorial-content strong {
    color: #ffd700;
}

#gameScreen {
    background: #000;
    padding: 0;
    z-index: 1;
    /* 画面見切れ防止 */
    overflow: hidden;
    max-width: 100vw;
    max-height: 100vh;
}

#statusBar {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    background: rgba(0, 0, 0, 0.9);
    padding: 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    z-index: 10;
    font-size: 1.1rem;
    border-bottom: 2px solid #c0392b;
}

#stageInfo {
    font-weight: bold;
    color: #ffd700;
}

#alertLevel {
    font-weight: bold;
    color: #ff4444;
}

#timer {
    font-weight: bold;
    color: #00ff88;
}

#weapons {
    display: flex;
    gap: 15px;
}

.weapon-display {
    background: rgba(255, 255, 255, 0.1);
    padding: 8px 12px;
    border-radius: 5px;
    border: 2px solid #c0392b;
    font-weight: bold;
}

#gameCanvas {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: #1a1a2e;
    border: 3px solid #c0392b;
    box-shadow: 0 0 30px rgba(192, 57, 43, 0.5);
    /* タッチイベント最適化 */
    touch-action: none;
    -webkit-tap-highlight-color: transparent;
    /* 画面見切れ防止 */
    max-width: calc(100vw - 40px);
    max-height: calc(100vh - 200px);
    object-fit: contain;
}

#controlGuide {
    position: absolute;
    bottom: 80px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 20px;
    z-index: 5;
    background: rgba(0, 0, 0, 0.8);
    padding: 10px 20px;
    border-radius: 10px;
    border: 2px solid #c0392b;
}

.guide-item {
    font-size: 1rem;
    font-weight: bold;
    color: #fff;
}

#assassinateBtn {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 15;
}

.assassinate-btn {
    font-size: 2rem;
    padding: 20px 50px;
    background: linear-gradient(135deg, #8b0000 0%, #4a0000 100%);
    box-shadow: 0 0 30px rgba(255, 0, 0, 0.8);
    animation: pulse 1s infinite;
}

@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}

#mobileControls {
    position: absolute;
    bottom: 20px;
    bottom: max(20px, env(safe-area-inset-bottom));
    width: 100%;
    display: none;
    z-index: 20;
    padding: 0 max(20px, env(safe-area-inset-right)) 0 max(20px, env(safe-area-inset-left));
    justify-content: space-between;
    align-items: flex-end;
    /* 画面見切れ防止 */
    box-sizing: border-box;
    max-width: 100vw;
    /* 殿様に重ならないよう、左右に余裕を持たせる */
    padding-left: max(20px, env(safe-area-inset-left) + 20px);
    padding-right: max(20px, env(safe-area-inset-right) + 20px);
}

#dpad {
    position: relative;
    width: 160px;
    height: 160px;
    /* 円形コントローラのベース */
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.15);
    border: 3px solid rgba(255, 255, 255, 0.5);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
}

.dpad-btn {
    position: absolute;
    width: 60px;
    height: 60px;
    background: rgba(255, 255, 255, 0.25);
    border: 2px solid rgba(255, 255, 255, 0.8);
    border-radius: 50%;
    color: #fff;
    font-size: 1.5rem;
    font-weight: bold;
    cursor: pointer;
    transition: background 0.1s ease-out, transform 0.1s ease-out, box-shadow 0.1s ease-out;
    display: flex;
    justify-content: center;
    align-items: center;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    /* ダブルタップ防止 */
    pointer-events: auto;
    /* ボタンの打感強化 */
    will-change: transform, background;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.dpad-btn:active {
    background: rgba(255, 255, 255, 0.7);
    transform: scale(0.92);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
}

/* 円形コントローラの配置 - 中心から均等に配置 */
#upBtn { 
    top: 5px; 
    left: 50%; 
    transform: translateX(-50%);
}
#downBtn { 
    bottom: 5px; 
    left: 50%; 
    transform: translateX(-50%);
}
#leftBtn { 
    top: 50%; 
    left: 5px; 
    transform: translateY(-50%);
}
#rightBtn { 
    top: 50%; 
    right: 5px; 
    transform: translateY(-50%);
}

.dpad-center {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 60px;
    height: 60px;
    background: rgba(255, 255, 255, 0.1);
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    pointer-events: none;
}

#attackButtons {
    display: flex;
    flex-direction: row;
    gap: 15px;
    align-items: flex-end;
    margin-right: 0;
    /* 右下に寄せる */
    justify-content: flex-end;
}

.attack-btn {
    width: 75px;
    height: 75px;
    min-width: 75px;
    min-height: 75px;
    background: rgba(192, 57, 43, 0.9);
    border: 3px solid #fff;
    border-radius: 50%;
    color: #fff;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.1s ease-out;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    gap: 2px;
    /* ダブルタップ防止 */
    pointer-events: auto;
    /* ボタンの打感強化 */
    will-change: transform, background;
    position: relative;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

.attack-btn:active {
    background: rgba(192, 57, 43, 1);
    transform: scale(0.88);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.6), inset 0 2px 8px rgba(0, 0, 0, 0.3);
}

.btn-label {
    font-size: 1rem;
    font-weight: bold;
    background: rgba(0, 0, 0, 0.5);
    padding: 2px 8px;
    border-radius: 3px;
}

.btn-icon {
    font-size: 1.8rem;
}

@media (max-width: 480px) {
    .btn-icon {
        font-size: 1.5rem;
    }
}

.btn-name {
    font-size: 0.8rem;
}

@media (max-width: 768px) {
    h1 { font-size: 1.8rem; }
    h2 { font-size: 1.5rem; }
    p { font-size: 1rem; }
    
    .btn {
        padding: 12px 30px;
        font-size: 1.1rem;
        min-height: 44px; /* iOS推奨タッチターゲットサイズ */
    }

    #statusBar {
        font-size: 0.9rem;
        padding: 10px;
        padding-top: max(10px, env(safe-area-inset-top));
    }

    #weapons {
        gap: 8px;
    }

    .weapon-display {
        padding: 5px 8px;
        font-size: 0.85rem;
    }

    #mobileControls {
        display: flex;
    }

    #controlGuide {
        display: none;
    }

    .tutorial-content {
        padding: 20px;
        font-size: 0.95rem;
    }

    .assassinate-btn {
        font-size: 1.5rem;
        padding: 15px 35px;
        min-height: 44px;
    }

    #gameCanvas {
        max-width: calc(100vw - 20px);
        max-height: calc(100vh - 180px);
    }
}

@media (max-width: 480px) {
    h1 { font-size: 1.5rem; }
    h2 { font-size: 1.3rem; }

    #statusBar {
        flex-direction: column;
        gap: 5px;
        align-items: flex-start;
        padding-top: max(10px, env(safe-area-inset-top));
    }

    #weapons {
        flex-wrap: wrap;
    }

    #dpad {
        width: 140px;
        height: 140px;
    }

    .dpad-btn {
        width: 55px; /* 人が押しやすい大きさに調整 */
        height: 55px;
        font-size: 1.3rem;
    }

    /* 円形コントローラの配置調整 */
    #upBtn { 
        top: 3px; 
        left: 50%; 
        transform: translateX(-50%);
    }
    #downBtn { 
        bottom: 3px; 
        left: 50%; 
        transform: translateX(-50%);
    }
    #leftBtn { 
        top: 50%; 
        left: 3px; 
        transform: translateY(-50%);
    }
    #rightBtn { 
        top: 50%; 
        right: 3px; 
        transform: translateY(-50%);
    }

    .dpad-center {
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 55px;
        height: 55px;
    }

    #attackButtons {
        gap: 12px;
    }

    .attack-btn {
        width: 70px;
        height: 70px;
        min-width: 70px;
        min-height: 70px;
    }

    #gameCanvas {
        max-width: calc(100vw - 10px);
        max-height: calc(100vh - 200px);
    }
}
