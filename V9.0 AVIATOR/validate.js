 const showPackagesBtn = document.getElementById('showPackagesBtn');
    const selectBtnWrapper = document.getElementById('selectBtnWrapper');
    const packageContainer = document.getElementById('packageContainer');
    const packageCards = document.querySelectorAll('.package-card');
    const selectedInfo = document.getElementById('selectedInfo');
    const tokenContainer = document.getElementById('tokenContainer');
    const tokenLabel = document.getElementById('tokenLabel');
    const tokenInput = document.getElementById('tokenInput');
    const whatsappBtn = document.getElementById('whatsappBtn');
    const validateBtn = document.getElementById('validateBtn');
    const btnGroup = document.getElementById('btnGroup');

    let selectedDuration = '';
    let selectedPrice = '';

    showPackagesBtn.addEventListener('click', () => {
        packageContainer.style.display = 'block';
        selectBtnWrapper.style.display = 'none';
    });

    packageCards.forEach(card => {
        card.addEventListener('click', () => {
            packageCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');

            selectedDuration = card.getAttribute('data-duration');
            selectedPrice = card.getAttribute('data-price');

            selectedInfo.textContent = `Selected: ${selectedDuration} for ${selectedPrice}`;
            tokenLabel.textContent = `TOKEN ID FOR ${selectedDuration.toUpperCase()}`;
            tokenInput.placeholder = `Enter ${selectedDuration} Token ID`;

            tokenContainer.style.display = 'block';
            btnGroup.style.display = 'flex';
            tokenInput.focus();
        });
    });

    whatsappBtn.addEventListener('click', () => {
        if(!selectedDuration) { alert("Please select a package first!"); return; }
        const phone = '254706685695';
        const message = `Hello Aviator Predictor ADMIN, I have selected a ${selectedDuration} package and am ready to pay. Please.`;
        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open('_blank');
    });


   validateBtn.addEventListener('click', () => {
    alert('Invalid token!');
});
