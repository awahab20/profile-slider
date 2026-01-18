var profiles = [
        {
            name: "Ustad Muhammad Muthair",
            role: "Web Developer",
            
        },
        {
            name: "Abdul Wahab",
            role: "Web Developer",
           
        },
        {
            name: "Raza",
            role: "Web Developer",
           
        },

        {
            name: "Saboor",
            role: "Web Developer",
           
        },
        {
            name: "Arsalan",
            role: "Web Developer",
           
        }
    ];

    let currentIndex = 0;

    function loadProfile(index) {
        document.getElementById("profileName").textContent = profiles[index].name;
        document.getElementById("profileRole").textContent = profiles[index].role;
        document.getElementById("profileImage").src = profiles[index].image;
    }

    function nextProfile() {
        currentIndex = (currentIndex + 1) % profiles.length;
        loadProfile(currentIndex);
    }

    function prevProfile() {
        currentIndex = (currentIndex - 1 + profiles.length) % profiles.length;
        loadProfile(currentIndex);
    }

    // Load first profile on page load
    loadProfile(currentIndex);