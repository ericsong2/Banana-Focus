const STORAGE_KEY = 'websites';
let websites = loadWebsites();
chrome.storage.sync.set({ focusOn: "false" });
function loadWebsites() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    try {
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.warn('There was an issue', e);
        return [];
    }
}

function saveWebsites() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(websites));
    chrome.storage.sync.set({ blockedUrls: websites });
}

function addWebsite(){
    let template = websites.map((website, index) => `<li>${website} <button type="button" class="remove-btn" data-index="${index}">x</button></li>`).join('\n');
    document.querySelector('ul').innerHTML = template;
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = e.target.dataset.index;
            websites.splice(index, 1);
            saveWebsites();
            addWebsite();
        });
    });
}

let btnAdd = document.querySelector('button.add-btn');
let btnStart = document.querySelector('button.start-btn');
let input = document.querySelector('input');

btnAdd.addEventListener('click', () =>{
    const value = input.value.trim();
    if (!value) return;
    websites.push(value);
    input.value = '';
    saveWebsites();
    addWebsite();
})
btnStart.addEventListener('click', () =>{
    window.location.href = "timer-page.html";
})
if (localStorage.getItem("isRunning") == "true") {
    window.location.href = "timer-page.html";
}
function returnWebsites(){
    return websites;
}
addWebsite();