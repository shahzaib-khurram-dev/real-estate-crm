export function initDashboard() {
    if (!JSON.parse(sessionStorage.getItem('user_session'))) {
        window.location.replace('../index.html')
    }

    const { user } = JSON.parse(sessionStorage.getItem('user_session'))
    const container = document.querySelector('.property-container')
    const addPropBtn = document.querySelector('.add-prop')
    const propModal = document.querySelector('#prop-modal')
    const closePropBtn = document.querySelector('#prop-btn-close')
    const propForm = document.querySelector('#add-prop-form')
    const scrollBar = document.querySelector('.infinte-scroll')
    const dummyText = document.querySelector('#dummy-text').textContent
    const propErrMsg = document.querySelector('.prop-err-msg')
    const search = document.querySelector('#search')
    const userPropContainer = document.querySelector('.user-prop-container')
    const properties = JSON.parse(localStorage.getItem('properties'))

    addPropBtn.addEventListener('click', e => propModal.showModal())
    closePropBtn.addEventListener('click', e => propModal.close())

    scrollBar.addEventListener('scroll', e => {
        const nearBottom = e.target.scrollTop + e.target.clientHeight >= e.target.scrollHeight - 50
        if (nearBottom) {
            const span = document.createElement('span')
            span.textContent = dummyText
            scrollBar.append(span)
        }
    })

    function searchProp(e) {
        const res = properties.filter(prop => prop.title.toLowerCase().includes(e.target.value.toLowerCase()))
        renderCards(res)
    }

    function debounceSearch(fn, delay) {
        let timer
        return function (...args) {
            clearTimeout(timer)
            timer = setTimeout(() => fn(...args), delay)
        }
    }

    search.addEventListener('input', debounceSearch(searchProp, 300))

    propForm.addEventListener('submit', e => {
        e.preventDefault()
        try {
            validatePropInput()
        } catch (err) {
            propErrMsg.textContent = err.message
            propErrMsg.style.display = 'block'
        }
    })

    function isValidRange(input, min, max, msg) {
        if (input < min || input > max)
            throw new Error(msg)
    }

    function isInList(input, list, msg) {
        if (!list.includes(input))
            throw new Error(msg)
    }

    function getFormData() {
        const fd = new FormData(propForm)
        return {
            title: fd.get('title').trim(),
            type: fd.get('prop-type'),
            area: fd.get('prop-area'),
            unit: fd.get('unit'),
            price: fd.get('price'),
            location: fd.get('location'),
            numBedroom: fd.get('nbr-bedroom'),
            numBathroom: fd.get('nbr-bathroom'),
            numFloors: fd.get('nbr-floors'),
            description: fd.get('description'),
            image: fd.get('image'),
            adType: fd.get('prop-for-attr')
        }
    }

    function validatePropInput() {
        const el = getFormData()
        if (!/^[a-zA-Z\d\s]{5,30}$/.test(el.title))
            throw new Error('Title must be 5-30 characters')
        isInList(el.type, ['house', 'flat', 'plot', 'commercial'], 'Incorrect Property Type')
        isValidRange(el.area, 1, 200, 'area can be 1-200')
        isInList(el.unit, ['marla', 'kanal'], `Invalid Unit ${el.unit}`)
        isValidRange(el.price, 10000, 1000000000, 'Price range is 10000 to 100 crore')
        if (!el.location)
            throw new Error('Must Provide Location')
        isValidRange(el.numBedroom, 1, 100, 'Incorrect range for bedrooms')
        isValidRange(el.numBathroom, 1, 100, 'Incorrect range for bathrooms')
        isValidRange(el.numFloors, 1, 50, 'Incorrect range for floors')
        if (!/^[a-zA-Z\/\d\s-.,]{30,200}$/.test(el.description))
            throw new Error('Description must contain 30-200 characters')
        if (!el.image)
            throw new Error('Must provide image url')
        isInList(el.adType, ['rent', 'sale'], 'Incorrect advertisement type')

        if (properties)
            localStorage.setItem('properties', JSON.stringify([...properties, { ...el, addedBy: user }]))
        else
            localStorage.setItem('properties', JSON.stringify([{ ...el, addedBy: user }]))
        window.location.reload()
        renderCards(properties)
    }

    function renderCards(allProperties) {
        container.innerHTML = ''
        if (allProperties) {
            allProperties.forEach((prop, i) => {
                container.innerHTML += `<a href="./listing.html?id=${i}" class="listing-link">
            <div class="card">
                <img id="prop-card-img" src=${prop.image} alt="">
                <h4 id="card-title">${prop.title}</h4>
            <div class="prop-info">
                <h5 class="prop-price">Rs. ${Number(prop.price).toLocaleString()}</h5>
                <p class="adtype-para">For ${prop.adType}</p>
            </div>
            <div class="icon-container">
            <div>
                <img src="../public/assets/bed_12086335.png" alt="" class="icons">
                <p class="bedroom-icon">${prop.numBedroom} Beds</p>
            </div>
            <div>
                <img src="../public/assets/bathtub_259973.png" alt="" class="icons">
                <p class="bathroom-icon">${prop.numBathroom} Baths</p>
            </div>
            <div>
                <img src="../public/assets/ladder_11403852.png" alt="" class="icons">
                <p class="floors-icon">${prop.numFloors} Floors</p>
                </div>
            </div>
            </div></a>`
            })
        } else {
            container.textContent = 'No properties Listed Yet'
        }
    }
    
    function renderSidebarCards() {
        const userProps = properties?.filter(prop => prop.addedBy === user)
        if (userProps) {
            userProps.forEach((prop, i) => {
                userPropContainer.innerHTML += `<a href="./listing.html?id=${i}" class="listing-link">
                <div class="user-prop-card">
                <img src=${prop.image} alt="">
                <div class="prop-basic-info">
                <p class="sidebar-prop-title">${prop.title}</p>
                <p class="sidebar-prop-price">Rs. ${Number(prop.price).toLocaleString()}</p>
                </div>
                </div></a>`
            })
        } else {
            userPropContainer.textContent = 'You have not added any properties'
        }
    }
    
    (function firstLoad() {
        renderCards(JSON.parse(localStorage.getItem('properties')))
        renderSidebarCards()
    })()
}