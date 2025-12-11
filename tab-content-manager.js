const contentMap = new Map();
contentMap.set(1, 'Content for tab1')
contentMap.set(2, 'Content for tab2')
contentMap.set(3, 'Content for tab3')
contentMap.set(4, 'Content for tab4')

export function getMessage(tabNumber){
    return contentMap.get(tabNumber);
}