

     // Set the year automatically
    document.getElementById('year').textContent = new Date().getFullYear();

    // Initialize Bootstrap tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    tooltipTriggerList.forEach(function (tooltipTriggerEl) {
      new bootstrap.Tooltip(tooltipTriggerEl)
    })


    document.getElementById('github-link').href = 'https://github.com/NoorsabaK';