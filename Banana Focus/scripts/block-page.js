chrome.storage.sync.get("focusOn", (items) => {
    const toggle = items && items.focusOn;   
    if (toggle === "true") {
        chrome.storage.sync.get("blockedUrls", (data) => {
            const urls = data.blockedUrls || [];
            for (i = 0; i < urls.length; i++){
                if (window.location.href.includes(urls[i])) {
                window.location.href = 'https://www.google.com';
                }
            }
        });
    }
});