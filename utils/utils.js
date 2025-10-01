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

function addObjectDataToDatabase(key, data){
    const initialData = fetchDataFromLocalStorage(key)
    const newData = initialData ? [...initialData, data] : [data]
    localStorage.setItem(key, JSON.stringify(newData))
    const storedData = fetchDataFromLocalStorage(key)

    return storedData
}

function updateCart(htmlElement, key){
    htmlElement.innerHTML = fetchDataFromLocalStorage(key) ? fetchDataFromLocalStorage(key).length : '0'
    // console.log(htmlElement)
}

export { fetchDataFromLocalStorage, removeItemFromArrayStoredInLocalStorage, addObjectDataToDatabase, updateCart }