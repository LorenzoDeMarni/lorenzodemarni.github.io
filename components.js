// Simple component system for portfolio website
document.addEventListener('DOMContentLoaded', function() {
    // Load navigation
    const navElement = document.getElementById('site-navigation');
    if (navElement) {
        navElement.innerHTML = `
        <div class="container">
            <a class="navbar-brand" href="index.html">Lorenzo DeMarni</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item"><a class="nav-link" href="index.html">Profile</a></li>
                    <li class="nav-item"><a class="nav-link" href="projects.html">Projects</a></li>
                    <li class="nav-item"><a class="nav-link" href="programming.html">Programming</a></li>
                </ul>
                <div class="d-flex">
                    <a href="https://github.com/LorenzoDeMarni" class="btn btn-outline-light btn-sm me-2">
                        <i class="fab fa-github"></i> GitHub
                    </a>
                    <a href="https://www.linkedin.com/in/lorenzo-demarni-60612220a/" class="btn btn-outline-light btn-sm">
                        <i class="fab fa-linkedin"></i> LinkedIn
                    </a>
                </div>
            </div>
        </div>
        `;
        
        // Update active nav link based on current page
        const currentPage = window.location.pathname.split('/').pop();
        const navLinks = navElement.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            if (link.getAttribute('href') === currentPage) {
                link.classList.add('active');
            }
        });
    }
    
    // Load footer
    const footerElement = document.getElementById('site-footer');
    if (footerElement) {
        footerElement.innerHTML = `
        <div class="container">
            <div class="row align-items-center">
                <div class="col-md-4 text-md-start mb-4 mb-md-0">
                    <h4 class="mb-4 section-title">Lorenzo DeMarni</h4>
                    <p class="mb-2"><i class="fas fa-map-marker-alt me-2"></i> Vancouver, BC, Canada</p>
                    <p class="mb-2"><i class="fas fa-phone me-2"></i> <a href="tel:+17789982664" class="text-light">+1 (778) 998-2664</a></p>
                    <p class="mb-2"><i class="fas fa-envelope me-2"></i> <a href="mailto:lorenzodemarni123@gmail.com" class="text-light">lorenzodemarni123@gmail.com</a></p>
                </div>
                
                <div class="col-md-4 mb-4 mb-md-0">
                    <h4 class="mb-4 section-title">Quick Links</h4>
                    <div class="d-flex flex-column align-items-center">
                        <a href="index.html" class="mb-2 text-light"><i class="fas fa-user me-2"></i>Profile</a>
                        <a href="projects.html" class="mb-2 text-light"><i class="fas fa-project-diagram me-2"></i>Projects</a>
                        <a href="programming.html" class="mb-2 text-light"><i class="fas fa-code me-2"></i>Programming</a>
                    </div>
                </div>
                
                <div class="col-md-4 text-md-end">
                    <h4 class="mb-4 section-title">Connect</h4>
                    <div class="mb-4">
                        <a href="https://github.com/LorenzoDeMarni" class="btn btn-outline-light me-2" target="_blank">
                            <i class="fab fa-github"></i> GitHub
                        </a>
                        <a href="https://www.linkedin.com/in/lorenzo-demarni-60612220a/" class="btn btn-outline-light" target="_blank">
                            <i class="fab fa-linkedin"></i> LinkedIn
                        </a>
                    </div>
                </div>
            </div>
            
            <hr class="my-4" style="border-color: var(--dark-grey-3);">
            
            <div class="row">
                <div class="col-12">
                    <p class="small">&copy; 2023 Lorenzo DeMarni Portfolio. All rights reserved.</p>
                </div>
            </div>
        </div>
        `;
    }
    
    // Project header builder function
    window.createProjectHeader = function(title, subtitle, developer, date) {
        return `
        <header class="text-center mb-5">
            <h1 class="main-title animate__animated animate__fadeInDown">${title}</h1>
            <p class="lead animate__animated animate__fadeInUp">${subtitle}</p>
            <div class="mt-4">
                <p><span class="collaborators"><i class="fas fa-user"></i> Developer:</span> ${developer}</p>
                <p><span class="collaborators"><i class="fas fa-calendar"></i> Date:</span> ${date}</p>
            </div>
        </header>
        `;
    }
    
    // Project overview builder function
    window.createProjectOverview = function(techStack, keyAreas, bulletPoints, imagePath) {
        const bulletPointsHTML = bulletPoints.map(point => `<li>${point}</li>`).join('');
        
        return `
        <div class="col-md-12 mb-5">
            <div class="card bg-dark text-white project-overview">
                <div class="card-body">
                    <h2 class="card-title">Project Overview</h2>
                    <div class="row">
                        <div class="col-md-8">
                            <p><strong class="section-title">🚀 Technologies Used:</strong> ${techStack}</p>
                            <p><strong class="section-title">📊 Key Areas:</strong> ${keyAreas}</p>
                            <ul>
                                ${bulletPointsHTML}
                            </ul>
                        </div>
                        <div class="col-md-4">
                            <div class="preview-image-container" onclick="openModal('${imagePath}')">
                                <img src="${imagePath}" class="preview-image img-fluid rounded" alt="Project Overview" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;
    }
    
    // Modal functionality
    window.openModal = function(imageSrc) {
        const modal = document.getElementById('imageModal');
        const modalImg = document.getElementById('modalImage');
        modal.style.display = "block";
        modalImg.src = imageSrc;
    }
    
    window.closeModal = function() {
        document.getElementById('imageModal').style.display = "none";
    }
    
    window.openVideoModal = function(videoSrc) {
        const modal = document.getElementById('videoModal');
        const modalVideo = modal.querySelector('video source');
        modalVideo.src = videoSrc;
        modal.querySelector('video').load(); // Reload video with new source
        modal.style.display = "block";
    }
    
    window.closeVideoModal = function() {
        const modal = document.getElementById('videoModal');
        const video = modal.querySelector('video');
        video.pause(); // Pause the video when closing
        modal.style.display = "none";
    }
    
    // Close modal with escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === "Escape") {
            window.closeModal();
            window.closeVideoModal();
        }
    });
    
    // Create card component
    window.createCard = function(title, content) {
        return `
        <div class="card bg-secondary">
            <div class="card-body">
                <h5>${title}</h5>
                ${content}
            </div>
        </div>
        `;
    }
    
    // Create section component
    window.createSection = function(title, content) {
        return `
        <div class="col-md-12 mb-5">
            <div class="card bg-dark text-white">
                <div class="card-body">
                    <h2 class="card-title">${title}</h2>
                    ${content}
                </div>
            </div>
        </div>
        `;
    }
}); 