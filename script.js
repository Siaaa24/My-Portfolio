function showPage(pageId, event) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Show selected page
    document.getElementById(pageId).classList.add('active');

    // Update navigation active class
    const navItems = document.querySelectorAll('nav li');
    navItems.forEach(item => item.classList.remove('active'));

    // Add active class to clicked nav item
    if (event) {
        event.target.classList.add('active');
    }
}

function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const container = document.getElementById('profilePhotoContainer');
            // Insert uploaded image & remove placeholder text
            container.style.backgroundImage = `url(${e.target.result})`;
            container.innerHTML = ""; 
        };
        reader.readAsDataURL(file);
    }
}
