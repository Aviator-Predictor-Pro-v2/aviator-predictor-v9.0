 // VPN Logic
    const vpnBtn = document.getElementById('vpnBtn');
    const vpnPopup = document.getElementById('vpnPopup');
    const connectVPN = document.getElementById('connectVPN');
    const loadingText = document.getElementById('loadingText');
    const connectedKey = document.getElementById('connectedKey');
    const closePopup = document.getElementById('closePopup');
    const countrySelect = document.getElementById('countrySelect');
    const proceedBtn = document.getElementById('proceedBtn');

    vpnBtn.addEventListener('click', () => {
        vpnPopup.style.display = 'flex';
    });

    connectVPN.addEventListener('click', () => {
        const country = countrySelect.value;
        loadingText.textContent = "Connecting...";
        connectVPN.disabled = true;
        let seconds = 0;
        const interval = setInterval(() => {
            seconds++;
            loadingText.textContent = `Connecting... ${seconds}s`;
            if(seconds >= 7){
                clearInterval(interval);
                loadingText.textContent = `AVIATOR V9.0 SECURED CONNECTED TO ${country}`;
                connectedKey.style.display = 'block';
                closePopup.style.display = 'inline-block';
                proceedBtn.classList.add('active');
                proceedBtn.disabled = false;
            }
        }, 1000);
    });

    closePopup.addEventListener('click', () => {
        vpnPopup.style.display = 'none';
    });

    proceedBtn.addEventListener('click', () => {
        if(proceedBtn.classList.contains('active')){
            window.location.href = "site.html"; // Redirect to another HTML file
        }
    });

    // Interactive Active Users Counter (fluctuates randomly)
    const userCountElem = document.getElementById('userCount');
    let userCount = Math.floor(Math.random() * (2499 - 1200 + 1)) + 1200; // start random between 1200-2499

    function fluctuateUsers() {
        // Random change between -10 and +10
        let change = Math.floor(Math.random() * 21) - 10; 
        userCount += change;

        // Keep within 1200 - 2499
        if(userCount < 1200) userCount = 1200;
        if(userCount > 2499) userCount = 2499;

        userCountElem.textContent = userCount.toLocaleString();
    }

    setInterval(fluctuateUsers, 2000); // update every 2 seconds
    fluctuateUsers();