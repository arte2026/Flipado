// Adapt the game's existing Android completion callback to the native WebView2 host.
(function () {
    const webView = window.chrome && window.chrome.webview;
    if (!webView || typeof webView.postMessage !== 'function' || typeof window.AndroidBridge !== 'undefined') {
        return;
    }

    const fileName = window.location.pathname.split('/').pop() || '';
    const puzzleId = fileName.replace(/\.html?$/i, '');
    if (!/^puzzle\d+-\d+$/.test(puzzleId)) return;

    window.AndroidBridge = {
        submitScore(_score, level) {
            if (!Number.isInteger(level) || level < 1) {
                console.error('Xbox achievement bridge received an invalid puzzle level:', level);
                return;
            }

            webView.postMessage({
                type: 'flip-o.puzzle-completed',
                schemaVersion: 1,
                puzzleId: puzzleId,
                level: level
            });
        }
    };
})();
