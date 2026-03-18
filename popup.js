
document.addEventListener('DOMContentLoaded', async () => {
  const tabList = document.getElementById('tab-list');
  const tabs = await chrome.tabs.query({});
  tabs.forEach(tab => {
    const li = document.createElement('li');
    li.className = 'tab';

    const favicon = document.createElement('img');
    favicon.src = tab.favIconUrl || 'images/icon-16.png';
    favicon.alt = '';
    favicon.width = 16;
    favicon.height = 16;
    favicon.style.marginRight = '8px';
    favicon.style.flexShrink = '0';

    const a = document.createElement('a');
    a.href = tab.url;
    a.textContent = tab.title || tab.url;
    a.target = '_blank';

    li.appendChild(favicon);
    li.appendChild(a);
    tabList.appendChild(li);
  });
});
