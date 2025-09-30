function fetchDataFromLocalStorage(key){
    let item = localStorage.getItem(key)
    item = JSON.parse(item)

    return item
}

function removeItemFromArrayStoredInLocalStorage(key, index){
    let item = localStorage.getItem(key)
    let newitem = JSON.parse(item)
    newitem.splice(index, 1)
    
    return newitem
}

export { fetchDataFromLocalStorage, removeItemFromArrayStoredInLocalStorage }