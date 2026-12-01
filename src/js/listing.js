export function initListingPage() {

    if (!JSON.parse(sessionStorage.getItem('user_session'))) {
        window.location.replace('../index.html')
    }

    const img = document.querySelector('.listing-img')
    const price = document.querySelector('.listing-price')
    const title = document.querySelector('.listing-title')
    const location = document.querySelector('.listing-location')
    const bed = document.querySelector('#bed')
    const bath = document.querySelector('#bath')
    const floor = document.querySelector('#floor')

    const desc = document.querySelector('.description')

    function renderPage() {
        const id = (new URLSearchParams(window.location.search)).get('id')
        if (!/^\d$/.test(id))
            throw new Error('incorrect id')
        const properties = JSON.parse(localStorage.getItem('properties'))
        const listing = properties.find((prop, i) => i === parseInt(id))
        console.log(properties, listing)
        if (listing) {
            img.setAttribute('src', listing.image)
            price.textContent = `Rs. ${parseInt(listing.price).toLocaleString()}`
            title.textContent = listing.title
            desc.textContent = listing.description
            bed.textContent = `${listing.numBedroom} Beds`
            bath.textContent = `${listing.numBathroom} Baths`
            floor.textContent = `${listing.numFloors} Floors`
            location.textContent = listing.location
        }
    }
    renderPage()
}