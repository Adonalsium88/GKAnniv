/*create transition to upon clicking next heading to slide 2*

*create transition upon clicking yes button heading to slide 4*

*create transition upon clicking no button heading to slide 3*

*create transition upon clicking again button heading back to slide 2*

*create transition from slide 4 upon clicking bookmark button heading to slide 5*

*optional: create back button from collage to letter. create button to go back to start from collage.*/

// GET MODAL + IDENTIFIERS FROM HTML
const modal = document.getElementById('zoom-modal');
const zoomedImage = document.getElementById('zoomed-image');
const polaroids = document.querySelectorAll('.polaroid');

// ADD IDENTIFIERS FOR EACH POLAROID INSTANCE
polaroids.forEach(polaroid => {
    polaroid.addEventListener('click', function () {
        // Show the modal and set the image source to the clicked polaroid's source
        modal.style.display = 'flex';
        zoomedImage.src = this.src;
    });
});

// CLOSE MODAL UPON CLICKING OUTSIDE
modal.addEventListener('click', function (event) {
    if (event.target === modal) {
        modal.style.display = 'none'; // Hide the modal
    }
});
