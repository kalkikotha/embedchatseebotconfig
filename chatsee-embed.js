(function () {
    'use strict';

    var CHATSEE_ROOT_ID = 'chatsee-embed-root';
    var CHATSEE_STYLE_ID = 'chatsee-embed-style';
    var CHATSEE_FONT_ID = 'chatsee-embed-font';
    var CHATSEE_DEFAULT_LOGO = "data:image/svg+xml,%3Csvg%20width%3D%2264%22%20height%3D%2264%22%20viewBox%3D%220%200%2064%2064%22%20fill%3D%22none%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2218%22%20fill%3D%22%234C1D95%22/%3E%3Cpath%20d%3D%22M18%2026C18%2020.4772%2022.4772%2016%2028%2016H36C41.5228%2016%2046%2020.4772%2046%2026V32C46%2037.5228%2041.5228%2042%2036%2042H31L23.5%2048V42H28C22.4772%2042%2018%2037.5228%2018%2032V26Z%22%20fill%3D%22white%22/%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%2229%22%20r%3D%222.5%22%20fill%3D%22%237E3BE2%22/%3E%3Ccircle%20cx%3D%2236%22%20cy%3D%2229%22%20r%3D%222.5%22%20fill%3D%22%237E3BE2%22/%3E%3Cpath%20d%3D%22M26%2035C29.5%2038%2034.5%2038%2038%2035%22%20stroke%3D%22%237E3BE2%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22/%3E%3C/svg%3E";
    var chatseeConfig = window.ChatSeeChatWidgetConfig || {};
    var chatseeBodyContent = "\n    <div>\n        <div id=\"chatsee-getter\" class=\"chatsee-getter\">\n            <button\n                id=\"cs-launcher-button\"\n                type=\"button\"\n                class=\"cs-launcher-button cs-launcher\"\n                aria-haspopup=\"dialog\"\n                aria-expanded=\"false\"\n                aria-label=\"Open ChatSee Guardian assistant\"\n            >\n                <img\n                    id=\"cs-launcher-img\"\n                    src=\"assets/chatsee-logo.svg\"\n                    class=\"cs-launcher-img\"\n                    alt=\"\"\n                    width=\"40\"\n                    height=\"40\"\n                />\n            </button>\n        </div>\n        <div id=\"chatsee-widget\" class=\"chatsee-widget\">\n            <div id=\"chatsee\" class=\"chatsee\">\n                <header class=\"cs-chat-header\">\n                    <div class=\"cs-chat-header-left\">\n                        <div class=\"cs-chat-avatar\">\n                            <img\n                                id=\"cs-header-avatar-img\"\n                                class=\"cs-chat-avatar-img\"\n                                src=\"assets/chatsee-logo.svg\"\n                                alt=\"\"\n                                width=\"22\"\n                                height=\"22\"\n                            />\n                        </div>\n                        <div class=\"cs-chat-header-text\">\n                            <div class=\"cs-chat-title-row\">\n                                <span class=\"cs-chat-title\">ChatSee Guardian</span>\n                            </div>\n                            <div class=\"cs-chat-status\">\n                                <span id=\"cs-chat-status-dot\" class=\"cs-status-dot\" aria-hidden=\"true\"></span>\n                                <span id=\"cs-chat-status-label\">Online</span>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"cs-header-actions\">\n                        <button id=\"cs-action-voice\" type=\"button\" class=\"cs-header-icon-btn cs-btn-voice\" title=\"Voice\" aria-label=\"Voice mode\">\n                            <svg class=\"cs-header-icon-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"9\" y=\"2\" width=\"6\" height=\"11\" rx=\"3\" fill=\"currentColor\"/><path d=\"M5 10C5 14.4183 8.13401 18 12 18C15.866 18 19 14.4183 19 10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"12\" y1=\"18\" x2=\"12\" y2=\"22\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"9\" y1=\"22\" x2=\"15\" y2=\"22\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>\n                        </button>\n                        <button id=\"cs-action-maximize\" type=\"button\" class=\"cs-header-icon-btn\" title=\"Widen chat\" aria-label=\"Widen chat\">\n                            <svg class=\"cs-header-icon-svg cs-icon-expand\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                                <polyline points=\"15 3 21 3 21 9\"></polyline>\n                                <polyline points=\"9 21 3 21 3 15\"></polyline>\n                                <line x1=\"21\" y1=\"3\" x2=\"14\" y2=\"10\"></line>\n                                <line x1=\"3\" y1=\"21\" x2=\"10\" y2=\"14\"></line>\n                            </svg>\n                            <svg class=\"cs-header-icon-svg cs-icon-collapse\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                                <polyline points=\"4 14 10 14 10 20\"></polyline>\n                                <polyline points=\"20 10 14 10 14 4\"></polyline>\n                                <line x1=\"14\" y1=\"10\" x2=\"21\" y2=\"3\"></line>\n                                <line x1=\"3\" y1=\"21\" x2=\"10\" y2=\"14\"></line>\n                            </svg>\n                        </button>\n                        <button id=\"cs-action-minimize\" type=\"button\" class=\"cs-header-icon-btn cs-btn-minimize\" title=\"Minimize\" aria-label=\"Minimize\">\n                            <svg class=\"cs-header-icon-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>\n                        </button>\n                        <button id=\"cs-action-close\" type=\"button\" class=\"cs-header-icon-btn\" title=\"Close\" aria-label=\"Close chat\">\n                            <svg class=\"cs-close-icon cs-close-icon--header\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M18.3 5.71a.9959.9959 0 00-1.41 0L12 10.59 7.11 5.7a.9959.9959 0 00-1.41 0c-.39.39-.39 1.02 0 1.41L10.59 12 5.7 16.89c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0L12 13.41l4.89 4.89c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4z\"></path></svg>\n                        </button>\n                    </div>\n                </header>\n\n                <div id=\"chatsee-chatbot-content\" class=\"chatsee-content\">\n                    <div id=\"cs-loading\" class=\"cs-loading\">\n                        Loading...\n                    </div>\n                    <iframe\n                        id=\"chatsee-iframe\"\n                        class=\"chatsee-iframe\"\n                        src=\"about:blank\"\n                        title=\"ChatSee Guardian chat\"\n                        allow=\"microphone *\"\n                    ></iframe>\n                </div>\n            </div>\n        </div>\n    </div>\n";
    var chatseeStyles = ":root {\n    --cs-shell-primary: #4C1D95;       /* rgb(76, 29, 149) */\n    --cs-shell-primary-dark: #884BE4;  /* rgb(136, 75, 228) */\n    --cs-shell-gradient: linear-gradient(135deg, var(--cs-shell-primary), var(--cs-shell-primary-dark));\n    --cs-shell-glow: rgba(76, 29, 149, 0.26);\n    --cs-shell-glow-strong: rgba(76, 29, 149, 0.32);\n    --cs-shell-title: #ffffff;\n    --cs-shell-status: #DDD6FE;\n    --cs-shell-icon: #EDE9FE;\n}\n\n.chatsee-widget,\n.chatsee-getter {\n    font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n}\n\n.chatsee-widget {\n    width: 400px;\n    position: fixed;\n    bottom: 20px;\n    right: 20px;\n    z-index: 1000;\n    opacity: 0;\n    visibility: hidden;\n    transform: translate(100%, 100%) scale(0.7);\n    transition:\n        opacity 0.3s ease-in-out,\n        visibility 0.3s ease-in-out,\n        transform 0.3s ease-in-out;\n    box-shadow:\n        0 0 10px rgba(0, 0, 0, 0.1),\n        0 4px 6px rgba(0, 0, 0, 0.08),\n        0 -4px 6px rgba(0, 0, 0, 0.04),\n        4px 0 6px rgba(0, 0, 0, 0.04),\n        -4px 0 6px rgba(0, 0, 0, 0.04);\n}\n\n.chatsee-widget.cs-no-transition,\n.chatsee-widget.cs-no-transition * {\n    transition: none !important;\n}\n\n.chatsee-widget.active {\n    opacity: 1;\n    visibility: visible;\n    transform: translate(0, 0) scale(1);\n    border-radius: 12px;\n    background-color: white;\n    display: flex;\n    flex-direction: column;\n    max-height: calc(100vh - 24px);\n    box-shadow:\n        0 0 15px rgba(0, 0, 0, 0.12),\n        0 6px 8px rgba(0, 0, 0, 0.1),\n        0 -6px 8px rgba(0, 0, 0, 0.06),\n        6px 0 8px rgba(0, 0, 0, 0.06),\n        -6px 0 8px rgba(0, 0, 0, 0.06);\n}\n\n.chatsee-getter {\n    position: fixed;\n    bottom: 20px;\n    right: 20px;\n    z-index: 1001;\n    opacity: 1;\n    visibility: visible;\n    transform: scale(1);\n    transition:\n        opacity 0.3s ease-in-out,\n        visibility 0.3s ease-in-out,\n        transform 0.3s ease-in-out;\n}\n\n.chatsee-getter.hidden {\n    opacity: 0;\n    visibility: hidden;\n    transform: scale(0.7);\n}\n\n#chatsee.chatsee {\n    display: flex;\n    flex-direction: column;\n    min-height: 0;\n}\n\n.chatsee-content {\n    position: relative;\n    height: 500px;\n    border-radius: 0 0 10px 10px;\n    overflow: hidden;\n}\n\n.chatsee-widget.active.cs-widget--maximized {\n    width: min(900px, calc(100vw - 40px));\n    max-width: calc(100vw - 40px);\n    height: min(620px, calc(100vh - 48px));\n    max-height: calc(100vh - 32px);\n    bottom: 20px;\n    right: 20px;\n    top: auto;\n    left: auto;\n    border-radius: 12px;\n    margin: 0;\n}\n\n.chatsee-widget.active.cs-widget--maximized #chatsee.chatsee {\n    flex: 1;\n    min-height: 0;\n}\n\n.chatsee-widget.active.cs-widget--maximized .chatsee-content {\n    flex: 1;\n    min-height: 0;\n    height: auto;\n    display: flex;\n    flex-direction: column;\n}\n\n.chatsee-widget.active.cs-widget--maximized .chatsee-iframe {\n    flex: 1;\n    min-height: 0;\n    width: 100%;\n    border: none;\n}\n\n.chatsee-widget.active.cs-widget--collapsed {\n    width: 360px;\n    max-height: none;\n}\n\n.chatsee-widget.cs-widget--collapsed .chatsee-content {\n    display: none;\n}\n\n.chatsee-widget.cs-widget--collapsed .cs-btn-voice {\n    display: none;\n}\n\n.chatsee-widget.cs-widget--collapsed .cs-btn-minimize {\n    display: none;\n}\n\n.chatsee-widget.active.cs-widget--collapsed #chatsee.chatsee {\n    min-height: 0;\n}\n\n.cs-loading {\n    position: absolute;\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    display: none;\n}\n\n.chatsee-iframe {\n    width: 100%;\n    height: 100%;\n    border: none;\n}\n\n.cs-launcher-button {\n    border: 0;\n    padding: 0;\n    font: inherit;\n    cursor: pointer;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    width: 60px;\n    height: 60px;\n    border-radius: 50%;\n    background-color: white;\n    box-shadow: 0 2px 6px 0 #0006;\n    transition:\n        transform 0.2s ease-in-out,\n        box-shadow 0.2s ease-in-out;\n}\n\n.cs-launcher-button.cs-launcher {\n    width: 64px;\n    height: 64px;\n    padding: 11px;\n    box-sizing: border-box;\n    overflow: hidden;\n    background: #ffffff;\n    border: 2px solid #4c1d95;\n    box-shadow: 0 6px 24px rgba(76, 29, 149, 0.18), 0 2px 8px rgba(0, 0, 0, 0.16);\n}\n\n.cs-launcher-button:hover {\n    transform: scale(1.1);\n    box-shadow: 0 4px 10px 0 #0006;\n}\n\n.cs-launcher-button.cs-launcher:hover {\n    box-shadow: 0 10px 32px rgba(76, 29, 149, 0.24), 0 2px 8px rgba(0, 0, 0, 0.18);\n}\n\n.cs-launcher-button:focus-visible,\n.cs-header-icon-btn:focus-visible {\n    outline: 2px solid rgba(255, 255, 255, 0.9);\n    outline-offset: 3px;\n}\n\n.cs-launcher-img {\n    width: 100%;\n    height: 100%;\n    object-fit: contain;\n    display: block;\n}\n\n.cs-chat-header {\n    background: var(--cs-shell-gradient);\n    padding: 14px 16px;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    flex-shrink: 0;\n    border-radius: 12px 12px 0 0;\n}\n\n.cs-chat-header-left {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    min-width: 0;\n}\n\n.cs-chat-avatar {\n    width: 40px;\n    height: 40px;\n    border-radius: 50%;\n    overflow: hidden;\n    background: #ffffff;\n    border: 2px solid #4c1d95;\n    flex-shrink: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n.cs-chat-avatar-img {\n    width: 22px;\n    height: 22px;\n    object-fit: contain;\n    display: block;\n}\n\n.cs-chat-header-text {\n    min-width: 0;\n}\n\n.cs-chat-title-row {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    flex-wrap: wrap;\n}\n\n.cs-chat-title {\n    font-size: 15px;\n    font-weight: 700;\n    color: var(--cs-shell-title);\n}\n\n.cs-chat-status {\n    font-size: 11px;\n    color: var(--cs-shell-status);\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    margin-top: 2px;\n}\n\n.cs-status-dot {\n    width: 6px;\n    height: 6px;\n    border-radius: 50%;\n    background: #22c55e;\n    display: inline-block;\n    flex-shrink: 0;\n}\n\n.cs-status-dot.cs-status-dot--typing {\n    background: #f59e0b;\n    animation: csStatusPulse 1s ease-in-out infinite;\n}\n\n@keyframes csStatusPulse {\n    0%,\n    100% {\n        opacity: 1;\n    }\n    50% {\n        opacity: 0.4;\n    }\n}\n\n.cs-header-actions {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    flex-shrink: 0;\n}\n\n.cs-header-icon-btn {\n    width: 34px;\n    height: 34px;\n    border-radius: 50%;\n    border: none;\n    padding: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n    color: var(--cs-shell-icon);\n    background: rgba(255, 255, 255, 0.12);\n    transition: background 0.15s ease, color 0.15s ease;\n    flex-shrink: 0;\n}\n\n.cs-header-icon-btn:hover {\n    background: rgba(255, 255, 255, 0.2);\n    color: #f1f5f9;\n}\n\n.cs-header-icon-svg {\n    width: 16px;\n    height: 16px;\n}\n\n.cs-icon-collapse {\n    display: none;\n}\n\n.chatsee-widget.active.cs-widget--maximized .cs-icon-expand {\n    display: none;\n}\n\n.chatsee-widget.active.cs-widget--maximized .cs-icon-collapse {\n    display: block;\n}\n\n.cs-close-icon {\n    width: 16px;\n    height: 16px;\n    fill: currentColor;\n}\n\n/* ------------------------------\n   Mobile Fullscreen Chatbot\n--------------------------------*/\n@media (max-width: 768px) {\n    .chatsee-widget {\n        width: 100vw;\n        height: 100vh;\n        bottom: 0;\n        right: 0;\n        left: 0;\n        top: 0;\n        border-radius: 0;\n        transform: translate(0, 0) scale(1);\n    }\n\n    .chatsee-widget.active {\n        border-radius: 0;\n    }\n\n    .chatsee-widget.active.cs-widget--maximized {\n        width: min(900px, calc(100vw - 24px));\n        max-width: calc(100vw - 24px);\n        height: min(620px, calc(100vh - 32px));\n        max-height: calc(100vh - 24px);\n        top: auto;\n        right: 12px;\n        bottom: 12px;\n        left: auto;\n        border-radius: 12px;\n    }\n\n    .chatsee-widget.active.cs-widget--maximized #chatsee.chatsee {\n        flex: 1;\n        min-height: 0;\n    }\n\n    .chatsee-widget.active.cs-widget--maximized .chatsee-content {\n        display: flex;\n        flex-direction: column;\n    }\n\n    .chatsee-widget.active.cs-widget--maximized .chatsee-iframe {\n        flex: 1;\n        min-height: 0;\n    }\n\n    .cs-chat-header {\n        border-radius: 0;\n    }\n\n    .chatsee {\n        display: flex;\n        flex-direction: column;\n        height: 100%;\n    }\n\n    .chatsee-content {\n        flex: 1;\n        height: auto;\n        border-radius: 0;\n        min-height: 0;\n        display: flex;\n        flex-direction: column;\n    }\n\n    .chatsee-iframe {\n        flex: 1;\n        min-height: 0;\n        width: 100%;\n    }\n\n    .chatsee-getter {\n        bottom: 16px;\n        right: 16px;\n    }\n}\n";

    function injectChatseeFont() {
        if (document.getElementById(CHATSEE_FONT_ID)) return;
        var link = document.createElement('link');
        link.id = CHATSEE_FONT_ID;
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap';
        document.head.appendChild(link);
    }

    function injectChatseeStyles() {
        if (document.getElementById(CHATSEE_STYLE_ID)) return;
        var style = document.createElement('style');
        style.id = CHATSEE_STYLE_ID;
        style.textContent = chatseeStyles;
        document.head.appendChild(style);
    }

    function injectChatseeMarkup() {
        if (document.getElementById(CHATSEE_ROOT_ID)) return false;
        var root = document.createElement('div');
        root.id = CHATSEE_ROOT_ID;
        var initialLogo = chatseeConfig.logoUrl || chatseeConfig.avatarUrl || CHATSEE_DEFAULT_LOGO;
        root.innerHTML = chatseeBodyContent.replace(/assets\/chatsee-logo\.svg/g, initialLogo);
        document.body.appendChild(root);
        return true;
    }

    function initChatseeEmbed() {
        if (!document.body) {
            window.setTimeout(initChatseeEmbed, 10);
            return;
        }
        if (document.getElementById(CHATSEE_ROOT_ID)) return;
        injectChatseeFont();
        injectChatseeStyles();
        injectChatseeMarkup();

/**
 * ChatSee parent embed shell. Mirrors RateFitParent in shape but uses only
 * CHATSEE_* variables and posts the `prajna-chatsee-config` message namespace
 * to the iframe so it can route ChatSee independently from RateFit.
 */

var CHATSEE_CHATBOT_PATH = typeof chatseeConfig.chatbotPath === 'string' && chatseeConfig.chatbotPath ? chatseeConfig.chatbotPath : '/v2/chatsee-chatbot';
var CHATSEE_CHATBOT_ORIGIN = typeof chatseeConfig.chatbotOrigin === 'string' && chatseeConfig.chatbotOrigin ? chatseeConfig.chatbotOrigin : 'https://agent.prajnallm.com';
var CHATSEE_DEFAULT_MARK_SRC = chatseeConfig.logoUrl || chatseeConfig.avatarUrl || CHATSEE_DEFAULT_LOGO;

var CHATSEE_DEFAULT_THEME = {
    // Header bar
    headerBgColor: '#4C1D95',
    headerBgAccentColor: '#884BE4',
    headerTitleColor: '#FFFFFF',
    headerStatusColor: '#DDD6FE',
    headerIconColor: '#EDE9FE',

    // Message bubbles
    queryMsgBgColor: '#7E3BE2',
    queryMsgTextColor: '#FFFFFF',
    responseMsgBgColor: '#F5F3FF',
    responseMsgTextColor: '#1F1147',
    chatWindowBgColor: '#FFFFFF',

    // Footer style
    poweredByText: '#9ca3af',

    // Voice overlay
    voicePanelBgColor: 'linear-gradient(160deg, #2E1065, #4C1D95, #5B21B6)',

    // Composer input style
    inputBoxBgColor: '#F5F3FF',
    inputBoxTextColor: '#1F1147',
    inputBoxPlaceholderColor: '#8B7AB8',
    inputBoxBorderColor: '#DDD6FE',

    chartColor: ['#5B21B6', '#7C3AED', '#A78BFA', '#C4B5FD', '#DDD6FE'],

    // Typography (forwarded to the chatbot iframe so embedders can rebrand fonts).
    fontFamily: '"Montserrat", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSizeBase: '14px',
    fontSizeTitle: '16px',
    fontSizeSmall: '12px',
    fontWeightBase: '500',
    fontWeightBold: '700',
};

var CHATSEE_THEME = Object.assign({}, CHATSEE_DEFAULT_THEME, chatseeConfig.theme || {});

var CHATSEE_AVATAR = {
    src: chatseeConfig.avatarUrl || CHATSEE_DEFAULT_MARK_SRC,
    alt: chatseeConfig.avatarAlt || '',
};

var CHATSEE_AVATAR_DEFAULT = {
    src: CHATSEE_AVATAR.src,
    alt: CHATSEE_AVATAR.alt,
};

var CHATSEE_LAUNCHER_ICON_DEFAULT = {
    src: chatseeConfig.launcherIconUrl || chatseeConfig.logoUrl || CHATSEE_DEFAULT_MARK_SRC,
    alt: chatseeConfig.launcherIconAlt || '',
};

var CHATSEE_LAUNCHER_ICON = {
    src: CHATSEE_LAUNCHER_ICON_DEFAULT.src,
    alt: CHATSEE_LAUNCHER_ICON_DEFAULT.alt,
};

var CHATSEE_EMBED = {
    clientId: typeof chatseeConfig.clientId === 'string' && chatseeConfig.clientId.trim() ? chatseeConfig.clientId.trim() : 'chatsee',
};

function getChatseeParentOrigin() {
    if (window.location && typeof window.location.origin === 'string' && window.location.origin) {
        return window.location.origin;
    }
    return 'null';
}

function getChatseeEmbedConfig() {
    return {
        clientId:
            CHATSEE_EMBED && typeof CHATSEE_EMBED.clientId === 'string'
                ? CHATSEE_EMBED.clientId
                : 'chatsee',
        parentOrigin: getChatseeParentOrigin(),
    };
}

function chatseeResolveImageSrcForIframe(src) {
    if (typeof src !== 'string' || !src.trim()) return '';
    var value = src.trim();
    if (/^(data:|blob:|https?:\/\/|\/\/)/i.test(value)) return value;
    if (window.location && window.location.protocol === 'file:') return '';
    try {
        return new URL(value, window.location.href).href;
    } catch (e) {
        return value;
    }
}

function resolveChatseeChatUrl() {
    var params = new URLSearchParams(window.location.search);
    var fromConfig = (chatseeConfig.chatbotUrl || chatseeConfig.chatUrl || '').trim();
    var fromQuery = (params.get('chat') || params.get('url') || '').trim();
    var defaultChat = CHATSEE_CHATBOT_ORIGIN.replace(/\/$/, '') + CHATSEE_CHATBOT_PATH;
    return fromQuery || fromConfig || defaultChat;
}

var chatseeResolvedChatUrl = resolveChatseeChatUrl();

function chatseeWithEmbedQuery(url) {
    try {
        var u = new URL(url);
        u.searchParams.set('embed', '1');
        return u.toString();
    } catch (e) {
        var sep = url.indexOf('?') >= 0 ? '&' : '?';
        return url + sep + 'embed=1';
    }
}

var chatseeResolvedIframeUrl = chatseeWithEmbedQuery(chatseeResolvedChatUrl);

var chatseeExpectedChatOrigin = '';
try {
    chatseeExpectedChatOrigin = new URL(chatseeResolvedIframeUrl).origin;
} catch (e) {
    /* ignore */
}

var chatseeWidgetMaximized = false;
var chatseeWidgetCollapsed = false;

function postToChatseeIframe(payload) {
    var f = document.getElementById('chatsee-iframe');
    if (!f || !f.contentWindow) return;
    try {
        f.contentWindow.postMessage(payload, chatseeExpectedChatOrigin || '*');
    } catch (err) {
        /* ignore */
    }
}

function postChatseeConfig() {
    var avatarSrc =
        CHATSEE_AVATAR && typeof CHATSEE_AVATAR.src === 'string' && CHATSEE_AVATAR.src
            ? CHATSEE_AVATAR.src
            : '';
    var iframeAvatarSrc = chatseeResolveImageSrcForIframe(avatarSrc);
    postToChatseeIframe({
        type: 'prajna-chatsee-config',
        theme: getChatseeChatbotTheme(),
        avatar: iframeAvatarSrc ? { src: iframeAvatarSrc } : null,
        embed: getChatseeEmbedConfig(),
    });
}

function getChatseeChatbotTheme() {
    var theme = CHATSEE_THEME || {};
    return {
        queryMsgBgColor: theme.queryMsgBgColor,
        queryMsgTextColor: theme.queryMsgTextColor,
        responseMsgBgColor: theme.responseMsgBgColor,
        responseMsgTextColor: theme.responseMsgTextColor,
        chatWindowBgColor: theme.chatWindowBgColor,
        poweredByText: theme.poweredByText,
        voicePanelBgColor: theme.voicePanelBgColor,
        inputBoxBgColor: theme.inputBoxBgColor,
        inputBoxTextColor: theme.inputBoxTextColor,
        inputBoxPlaceholderColor: theme.inputBoxPlaceholderColor,
        inputBoxBorderColor: theme.inputBoxBorderColor,
        chartColor: theme.chartColor,
        fontFamily: theme.fontFamily,
        fontSizeBase: theme.fontSizeBase,
        fontSizeTitle: theme.fontSizeTitle,
        fontSizeSmall: theme.fontSizeSmall,
        fontWeightBase: theme.fontWeightBase,
        fontWeightBold: theme.fontWeightBold,
    };
}

function getChatseeAvatarSrc() {
    return CHATSEE_AVATAR && typeof CHATSEE_AVATAR.src === 'string' && CHATSEE_AVATAR.src
        ? CHATSEE_AVATAR.src
        : CHATSEE_AVATAR_DEFAULT.src;
}

function getChatseeAvatarAlt() {
    return CHATSEE_AVATAR && typeof CHATSEE_AVATAR.alt === 'string'
        ? CHATSEE_AVATAR.alt
        : CHATSEE_AVATAR_DEFAULT.alt;
}

function chatseeParseColorToRgb(input) {
    if (typeof input !== 'string') return null;
    var s = input.trim();
    if (!s) return null;
    if (s.charAt(0) === '#') {
        var hex = s.slice(1);
        if (hex.length === 3) {
            hex = hex.charAt(0) + hex.charAt(0) + hex.charAt(1) + hex.charAt(1) + hex.charAt(2) + hex.charAt(2);
        }
        if (hex.length !== 6 || /[^0-9a-fA-F]/.test(hex)) return null;
        return {
            r: parseInt(hex.slice(0, 2), 16),
            g: parseInt(hex.slice(2, 4), 16),
            b: parseInt(hex.slice(4, 6), 16),
        };
    }
    var m = s.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (m) {
        return { r: parseInt(m[1], 10), g: parseInt(m[2], 10), b: parseInt(m[3], 10) };
    }
    return null;
}

function chatseeRgbaFromColor(color, alpha) {
    var rgb = chatseeParseColorToRgb(color);
    if (!rgb) return null;
    return 'rgba(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ', ' + alpha + ')';
}

function getChatseeThemeString(key) {
    var current = CHATSEE_THEME || {};
    if (typeof current[key] === 'string' && current[key]) return current[key];
    return CHATSEE_DEFAULT_THEME[key];
}

function applyChatseeShellTheme() {
    var root = document.documentElement;
    if (!root || !root.style) return;

    var headerBgColor = getChatseeThemeString('headerBgColor');
    var headerBgAccentColor = getChatseeThemeString('headerBgAccentColor');

    root.style.setProperty('--cs-shell-primary', headerBgColor);
    root.style.setProperty('--cs-shell-primary-dark', headerBgAccentColor);
    root.style.setProperty('--cs-shell-title', getChatseeThemeString('headerTitleColor'));
    root.style.setProperty('--cs-shell-status', getChatseeThemeString('headerStatusColor'));
    root.style.setProperty('--cs-shell-icon', getChatseeThemeString('headerIconColor'));
    root.style.setProperty(
        '--cs-shell-gradient',
        'linear-gradient(135deg, ' + headerBgColor + ', ' + headerBgAccentColor + ')'
    );

    var glow = chatseeRgbaFromColor(headerBgColor, 0.35);
    var glowStrong = chatseeRgbaFromColor(headerBgColor, 0.4);
    if (glow) root.style.setProperty('--cs-shell-glow', glow);
    if (glowStrong) root.style.setProperty('--cs-shell-glow-strong', glowStrong);
}

function applyChatseeLauncherIcon() {
    var img = document.getElementById('cs-launcher-img');
    if (!img) return;
    var src =
        CHATSEE_LAUNCHER_ICON && typeof CHATSEE_LAUNCHER_ICON.src === 'string' && CHATSEE_LAUNCHER_ICON.src
            ? CHATSEE_LAUNCHER_ICON.src
            : CHATSEE_LAUNCHER_ICON_DEFAULT.src;
    var alt =
        CHATSEE_LAUNCHER_ICON && typeof CHATSEE_LAUNCHER_ICON.alt === 'string'
            ? CHATSEE_LAUNCHER_ICON.alt
            : CHATSEE_LAUNCHER_ICON_DEFAULT.alt;
    if (img.getAttribute('src') !== src) {
        img.setAttribute('src', src);
    }
    img.setAttribute('alt', alt);
}

function applyChatseeHeaderAvatar() {
    var img = document.getElementById('cs-header-avatar-img');
    if (!img) return;
    var src = getChatseeAvatarSrc();
    var alt = getChatseeAvatarAlt();
    if (img.getAttribute('src') !== src) {
        img.setAttribute('src', src);
    }
    img.setAttribute('alt', alt);
}

function chatseeShellOpenVoice() {
    postToChatseeIframe({ type: 'prajna-chatsee-action', action: 'voice' });
}

function chatseeShellToggleMaximize() {
    if (!chatseeWidget || !chatseeWidget.classList.contains('active')) return;
    if (chatseeWidgetCollapsed) {
        chatseeWidget.classList.add('cs-no-transition');
        chatseeWidget.classList.remove('cs-widget--collapsed');
        chatseeWidgetCollapsed = false;

        chatseeWidget.classList.remove('cs-widget--maximized');
        chatseeWidgetMaximized = false;

        requestAnimationFrame(function () {
            if (!chatseeWidget) return;
            chatseeWidget.classList.remove('cs-no-transition');
        });
        return;
    }
    chatseeWidgetMaximized = !chatseeWidgetMaximized;
    chatseeWidget.classList.toggle('cs-widget--maximized', chatseeWidgetMaximized);
}

function chatseeShellMinimizeWidget() {
    if (!chatseeWidget) return;
    if (chatseeIsMinimized) return;

    if (chatseeWidget.classList.contains('cs-widget--maximized')) {
        chatseeWidget.classList.remove('cs-widget--maximized');
        chatseeWidgetMaximized = false;
    }
    chatseeWidgetCollapsed = !chatseeWidgetCollapsed;
    chatseeWidget.classList.toggle('cs-widget--collapsed', chatseeWidgetCollapsed);
}

function chatseeShellCloseWidget() {
    if (chatseeIsMinimized) return;

    chatseeIsMinimized = true;

    if (chatseeWidget) chatseeWidget.classList.remove('active');
    if (chatseeGetter) chatseeGetter.classList.remove('hidden');
    if (chatseeLauncherButton) chatseeLauncherButton.setAttribute('aria-expanded', 'false');

    setTimeout(function () {
        if (chatseeWidget) {
            chatseeWidget.classList.remove('cs-widget--maximized');
            chatseeWidget.classList.remove('cs-widget--collapsed');
        }
        chatseeWidgetMaximized = false;
        chatseeWidgetCollapsed = false;
    }, 350);
}

function applyChatseeShellStreamingState(streaming) {
    var dot = document.getElementById('cs-chat-status-dot');
    var label = document.getElementById('cs-chat-status-label');
    if (label) {
        label.textContent = streaming ? 'Typing...' : 'Online';
    }
    if (dot) {
        if (streaming) {
            dot.classList.add('cs-status-dot--typing');
        } else {
            dot.classList.remove('cs-status-dot--typing');
        }
    }
}

window.addEventListener('message', function (event) {
    var d = event.data;
    if (!d || d.type !== 'prajna-chatsee-status') return;
    if (chatseeExpectedChatOrigin && event.origin !== chatseeExpectedChatOrigin) return;
    applyChatseeShellStreamingState(!!d.streaming);
});

let chatseeIsMinimized = true;
const chatseeGetter = document.getElementById('chatsee-getter');
const chatseeLoadingIndicator = document.getElementById('cs-loading');
const chatseeIframe = document.getElementById('chatsee-iframe');
const chatseeWidget = document.getElementById('chatsee-widget');
const chatseeLauncherButton = document.getElementById('cs-launcher-button');
const chatseeVoiceButton = document.getElementById('cs-action-voice');
const chatseeMaximizeButton = document.getElementById('cs-action-maximize');
const chatseeMinimizeButton = document.getElementById('cs-action-minimize');
const chatseeCloseButton = document.getElementById('cs-action-close');

function toggleChatseeChatbot() {
    chatseeIsMinimized = !chatseeIsMinimized;

    if (chatseeIsMinimized && chatseeWidget) {
        chatseeWidget.classList.remove('cs-widget--maximized');
        chatseeWidgetMaximized = false;
        chatseeWidget.classList.remove('cs-widget--collapsed');
        chatseeWidgetCollapsed = false;
    }
    if (!chatseeIsMinimized && chatseeWidget) {
        chatseeWidget.classList.remove('cs-widget--collapsed');
        chatseeWidgetCollapsed = false;
    }
    if (chatseeWidget) chatseeWidget.classList.toggle('active');
    if (chatseeGetter) chatseeGetter.classList.toggle('hidden');
    if (chatseeLauncherButton) chatseeLauncherButton.setAttribute('aria-expanded', String(!chatseeIsMinimized));
}

function showChatseeLoading() {
    if (chatseeLoadingIndicator) chatseeLoadingIndicator.style.display = 'block';
}

function hideChatseeLoading() {
    if (chatseeLoadingIndicator) chatseeLoadingIndicator.style.display = 'none';
}

function chatseeBindClick(element, handler) {
    if (element) element.addEventListener('click', handler);
}

chatseeBindClick(chatseeLauncherButton, toggleChatseeChatbot);
chatseeBindClick(chatseeVoiceButton, chatseeShellOpenVoice);
chatseeBindClick(chatseeMaximizeButton, chatseeShellToggleMaximize);
chatseeBindClick(chatseeMinimizeButton, chatseeShellMinimizeWidget);
chatseeBindClick(chatseeCloseButton, chatseeShellCloseWidget);

if (chatseeIframe) {
    chatseeIframe.onload = function () {
        hideChatseeLoading();
        applyChatseeShellStreamingState(false);
        if (chatseeWidget) {
            chatseeWidget.classList.remove('cs-widget--maximized');
            chatseeWidgetMaximized = false;
            chatseeWidget.classList.remove('cs-widget--collapsed');
            chatseeWidgetCollapsed = false;
        }
        if (!chatseeIsMinimized && chatseeLoadingIndicator) {
            chatseeLoadingIndicator.style.display = 'none';
        }
        postChatseeConfig();
    };
    chatseeIframe.src = chatseeResolvedIframeUrl;
}
window.addEventListener('message', function (event) {
    var d = event.data;
    if (!d || d.type !== 'prajna-chatsee-ready') return;
    if (chatseeExpectedChatOrigin && event.origin !== chatseeExpectedChatOrigin) return;
    postChatseeConfig();
});

window.ChatSeeChatWidget = {
    setTheme: function (partialTheme) {
        if (partialTheme && typeof partialTheme === 'object') {
            CHATSEE_THEME = Object.assign({}, CHATSEE_THEME || {}, partialTheme);
        } else {
            CHATSEE_THEME = Object.assign({}, CHATSEE_DEFAULT_THEME);
        }
        applyChatseeShellTheme();
        postChatseeConfig();
    },
    resetTheme: function () {
        CHATSEE_THEME = Object.assign({}, CHATSEE_DEFAULT_THEME);
        applyChatseeShellTheme();
        postChatseeConfig();
    },
    setAvatar: function (srcOrObj) {
        if (!srcOrObj) {
            CHATSEE_AVATAR = Object.assign({}, CHATSEE_AVATAR_DEFAULT);
        } else if (typeof srcOrObj === 'string') {
            CHATSEE_AVATAR = { src: srcOrObj, alt: CHATSEE_AVATAR.alt || '' };
        } else if (typeof srcOrObj === 'object') {
            var avatarSrc =
                typeof srcOrObj.src === 'string' && srcOrObj.src
                    ? srcOrObj.src
                    : CHATSEE_AVATAR.src;
            var avatarAlt =
                typeof srcOrObj.alt === 'string'
                    ? srcOrObj.alt
                    : CHATSEE_AVATAR.alt || '';
            CHATSEE_AVATAR = { src: avatarSrc, alt: avatarAlt };
        }
        applyChatseeHeaderAvatar();
        postChatseeConfig();
    },
    setLauncherIcon: function (srcOrObj) {
        if (!srcOrObj) {
            CHATSEE_LAUNCHER_ICON = {
                src: CHATSEE_LAUNCHER_ICON_DEFAULT.src,
                alt: CHATSEE_LAUNCHER_ICON_DEFAULT.alt,
            };
        } else if (typeof srcOrObj === 'string') {
            CHATSEE_LAUNCHER_ICON = { src: srcOrObj, alt: CHATSEE_LAUNCHER_ICON.alt || '' };
        } else if (typeof srcOrObj === 'object') {
            var nextSrc =
                typeof srcOrObj.src === 'string' && srcOrObj.src
                    ? srcOrObj.src
                    : CHATSEE_LAUNCHER_ICON.src;
            var nextAlt =
                typeof srcOrObj.alt === 'string'
                    ? srcOrObj.alt
                    : CHATSEE_LAUNCHER_ICON.alt || '';
            CHATSEE_LAUNCHER_ICON = { src: nextSrc, alt: nextAlt };
        }
        applyChatseeLauncherIcon();
    },
    setClientId: function (clientId) {
        if (typeof clientId === 'string' && clientId.trim()) {
            CHATSEE_EMBED.clientId = clientId.trim();
            postChatseeConfig();
        }
    },
    open: function () {
        if (chatseeIsMinimized) toggleChatseeChatbot();
    },
    close: function () {
        if (!chatseeIsMinimized) chatseeShellCloseWidget();
    },
    toggle: function () {
        toggleChatseeChatbot();
    },
    reload: function () {
        reloadChatseeChat();
    },
};

function reloadChatseeChat() {
    if (chatseeWidget) {
        chatseeWidget.classList.remove('cs-widget--maximized');
        chatseeWidgetMaximized = false;
    }
    if (chatseeIframe) {
        chatseeIframe.src = chatseeResolvedIframeUrl;
    }
    showChatseeLoading();
}

applyChatseeShellTheme();
applyChatseeLauncherIcon();
applyChatseeHeaderAvatar();
showChatseeLoading();

    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initChatseeEmbed);
    } else {
        initChatseeEmbed();
    }
})();
