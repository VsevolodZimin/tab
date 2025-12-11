import { TabIterator } from "./tab-iterator.js";
import { getMessage } from "./tab-content-manager.js";

const tab1 = document.getElementById('tab1');
const tab2 = document.getElementById('tab2');
const tab3 = document.getElementById('tab3');
const tab4 = document.getElementById('tab4');
const tabGroup = document.querySelector('.tab-group');
const contentBox = document.getElementById('content-box');
const iterator = new TabIterator(tab1, tab2, tab3, tab4);

init();

iterator.getTabs().forEach(tab => {
    const i = +tab.dataset.tab
    tab.addEventListener('mousedown', () => {
        iterator.setCurrentIndex(i - 1);
        showMessage(i)
    });
})

tabGroup.addEventListener('keydown', (event)=>{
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
    tab1.focus();
    showMessage(+(iterator.current(1)).dataset.tab);
}

function showMessage(tabNumber){
    contentBox.textContent = getMessage(tabNumber);
}