export class TabIterator {
    #tabs;
    #currentIndex = 0;
    #max;
    constructor(...pTabs){
        this.#max = pTabs.length;
        this.#tabs = pTabs;
    }

    current(){
        return this.#tabs[this.#currentIndex]
    };

    getTabs(){
        return this.#tabs;
    }

    next(){
        const result = this.#tabs[(this.#currentIndex + 1) % this.#max];
        this.#currentIndex = (this.#currentIndex + 1) % this.#max;
        return result;
    };

    prev(){
        const result = this.#tabs[(this.#currentIndex - 1 + this.#max) % this.#max];
        this.#currentIndex = (this.#currentIndex - 1 + this.#max) % this.#max;
        return result;
    }

    setCurrentIndex(tabIndex){
        this.#currentIndex = tabIndex; 
    }
} 