'use strict';
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'fountain-open-verse',
    title: 'Read "%s" in Fountain (Zero Ads)',
    contexts: ['selection']
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === 'fountain-open-verse' && info.selectionText) {
    const q = encodeURIComponent(String(info.selectionText).trim().slice(0, 120));
    chrome.tabs.create({ url: 'https://fountain.quest/search?q=' + q });
  }
});
