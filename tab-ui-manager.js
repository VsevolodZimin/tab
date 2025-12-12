import { TabIterator } from "./tab-iterator.js";

const tabButtonGroup = document.querySelector('.tab-button-group');
const tabContentBox = document.querySelector('.tab-content-box');
const tabs = Array.from(document.querySelectorAll('.tab-button-group .tab'));
const iterator = new TabIterator(...tabs);

init();

iterator.getTabs().forEach(tab => {
    const i = +tab.dataset.tab
    tab.addEventListener('mousedown', () => {
        iterator.setCurrentIndex(i - 1);
        showMessage(i)
    });
})

tabButtonGroup.addEventListener('keydown', (event)=>{
    if(event.key === "ArrowLeft"){
        iterator.prev().focus(); 
        showMessage(+(iterator.current().dataset.tab));
    }
    else if(event.key === "ArrowRight"){
        iterator.next().focus(); 
        showMessage(+(iterator.current().dataset.tab));
    }
})

function init(){
    const firstTab = tabs.find(tab => tab.id === 'tab1')
    firstTab.focus();
    showMessage(+(iterator.current(1)).dataset.tab);
}

function showMessage(tabNumber){
    const tabsContent = tabContentBox.querySelectorAll('.tab-content-box--tab');
    tabsContent.forEach(tabContent => { tabContent.classList.add('hidden') });
    const selectedTab = tabContentBox.querySelector(`#tab-content-box--tab${tabNumber}`);
    selectedTab.classList.remove('hidden');
}