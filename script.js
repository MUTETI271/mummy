document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const openBtn = document.getElementById('open-card-btn');
    const closeBtn = document.getElementById('close-card-btn');
    const card = document.getElementById('affirmation-card');
    const overlay = document.getElementById('overlay');
    const uploadArea = document.getElementById('upload-area');
    const imageInput = document.getElementById('image-input');
    const uploadedImage = document.getElementById('uploaded-image');
    const uploadLabel = document.querySelector('.upload-label');

    // Open Card
    openBtn.addEventListener('click', () => {
        card.classList.add('active');
        overlay.classList.add('active');
    });

    // Close Card Function
    function closeCard() {
        card.classList.remove('active');
        overlay.classList.remove('active');
    }

    // Close Triggers
    closeBtn.addEventListener('click', closeCard);
    overlay.addEventListener('click', closeCard);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeCard();
    });

    // Handle Image Upload
    uploadArea.addEventListener('click', () => imageInput.click());

    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            uploadedImage.src = event.target.result;
            uploadedImage.style.display = 'block';
            uploadLabel.textContent = '📷 Change Photo';
        };
        reader.readAsDataURL(file);
    });
});