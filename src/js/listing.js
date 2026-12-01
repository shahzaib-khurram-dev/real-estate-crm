export function initListingPage() {

    const { user } = JSON.parse(sessionStorage.getItem('user_session'))

    function checkSession() {
        const id = (new URLSearchParams(window.location.search)).get('id')
        const props = JSON.parse(localStorage.getItem('properties'))
        const [filteredProp] = props.filter(prop => prop.id === id && prop.addedBy === user)
        if (!user || !filteredProp) {
            window.location.replace('./dashboard.html')
        }
    }
    checkSession()

    const img = document.querySelector('.listing-img')
    const price = document.querySelector('.listing-price')
    const title = document.querySelector('.listing-title')
    const location = document.querySelector('.listing-location')
    const bed = document.querySelector('#bed')
    const bath = document.querySelector('#bath')
    const floor = document.querySelector('#floor')
    const notes = document.querySelector('.prop-notes')

    const desc = document.querySelector('.description')

    function renderPage() {
        const id = (new URLSearchParams(window.location.search)).get('id')
        const properties = JSON.parse(localStorage.getItem('properties'))
        const listing = properties.find(prop => prop.id === id)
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

    function renderPropNotes() {
        const allProps = JSON.parse(localStorage.getItem('properties'))
        const id = (new URLSearchParams(window.location.search)).get('id')
        const [filteredProp] = allProps.filter(prop => prop.id === id)
        if (filteredProp.notes.length === 0) {
            const para = document.createElement('p')
            para.classList.add('note-para')
            para.textContent = 'No notes added for this property'
            notes.append(para)
        } else {
            filteredProp.notes?.forEach((note, i) => {
                const para = document.createElement('p')
                para.classList.add('note-para')
                para.textContent = `${i + 1}- ${note}`
                notes.append(para)
            })
        }
    }
    renderPropNotes()
}