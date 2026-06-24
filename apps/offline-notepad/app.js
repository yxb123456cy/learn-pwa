import { get, set } from 'idb-keyval';

const NOTE_KEY = 'offline-notepad-content';
const noteInput = document.getElementById('note-input');
const networkStatus = document.getElementById('network-status');

// 3.1 启动时加载已保存的笔记
async function loadNote() {
    try {
        const savedNote = await get(NOTE_KEY);
        if (savedNote) {
            noteInput.value = savedNote;
        }
    } catch (err) {
        console.error('加载笔记失败:', err);
    }
}

// 3.2 监听输入并保存到 IndexedDB
noteInput.addEventListener('input', async (e) => {
    try {
        await set(NOTE_KEY, e.target.value);
    } catch (err) {
        console.error('保存笔记失败:', err);
    }
});

// 3.3 动态更新 UI 状态指示器
function updateNetworkStatus() {
    if (navigator.onLine) {
        networkStatus.textContent = '在线';
        networkStatus.classList.remove('offline');
        networkStatus.classList.add('online');
    } else {
        networkStatus.textContent = '离线';
        networkStatus.classList.remove('online');
        networkStatus.classList.add('offline');
    }
}

window.addEventListener('online', updateNetworkStatus);
window.addEventListener('offline', updateNetworkStatus);

// 初始化状态
updateNetworkStatus();
loadNote();

// 4.1 注册 Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('ServiceWorker 注册成功: ', registration.scope);
            })
            .catch(err => {
                console.log('ServiceWorker 注册失败: ', err);
            });
    });
}
