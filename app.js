document.addEventListener('DOMContentLoaded', () => {
    
    // --- Scroll Progress Bar ---
    const progressBar = document.querySelector('.scroll-progress');
    window.addEventListener('scroll', () => {
        let scrollTop = window.scrollY;
        let docHeight = document.body.offsetHeight;
        let winHeight = window.innerHeight;
        let scrollPercent = scrollTop / (docHeight - winHeight);
        let scrollPercentRounded = Math.round(scrollPercent * 100);
        progressBar.style.width = `${scrollPercentRounded}%`;
    });

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const closeMenuBtn = document.querySelector('.close-menu');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });

    closeMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    // --- Active Link Highlighting ---
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            
            // If it's a counter, animate it
            if(entry.target.classList.contains('about-text')) {
                animateCounters();
            }
            
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // --- Animated Counters ---
    let countersAnimated = false;
    function animateCounters() {
        if(countersAnimated) return;
        const counters = document.querySelectorAll('.stat-num');
        const speed = 200;

        counters.forEach(counter => {
            const animate = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(animate, 20);
                } else {
                    counter.innerText = target;
                }
            };
            animate();
        });
        countersAnimated = true;
    }

    // --- Product Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');

            productCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => card.style.opacity = '1', 50);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 400);
                }
            });
        });
    });

    // --- Product Modal Data & Logic ---
    const productData = {
        'sdl': {
            title: 'SDL - Secure Door Latch',
            category: 'Compact Rim',
            desc: 'Compact and highly durable latch designed specifically for modern residential doors. Features an advanced dimple key system for enhanced protection.',
            mat: 'Zinc Alloy / Brass',
            weight: '1.2 kg',
            key: 'Dimple Key',
            img: 'assets/images/rim-lock.png'
        },
        'ssdtb': {
            title: 'SSDTB - Secure Small Dead Tri Bolt',
            category: 'Compact Rim',
            desc: 'Advanced three-bolt locking mechanism packed into a compact body. Perfect for modern residential and light commercial doors requiring high-end security.',
            mat: 'Hardened Steel',
            weight: '1.5 kg',
            key: 'Ultra Key',
            img: 'assets/images/deadbolt.png'
        },
        'ssdb': {
            title: 'SSDB - Sky Secure Dead Bolt',
            category: 'Standard Rim',
            desc: 'Standard dead bolt system engineered for maximum resistance against physical attacks. Provides robust security for main entrance doors.',
            mat: 'Solid Steel',
            weight: '2.1 kg',
            key: 'Dimple Key',
            img: 'assets/images/rim-lock.png'
        },
        'ss': {
            title: 'SS - Sky Secure 33',
            category: 'Standard Rim',
            desc: 'The industry standard choice for heavy industrial and commercial doors. Features a classic yet highly secure locking mechanism.',
            mat: 'Cast Iron Base',
            weight: '1.8 kg',
            key: 'Regular Key',
            img: 'assets/images/deadbolt.png'
        },
        'tdbs': {
            title: 'TDBS - Tri-Dead Bolt Secure',
            category: 'Mighty Bolt',
            desc: 'Part of our Mighty Bolt series, featuring three massive steel bolts that provide unparalleled resistance against forced entry.',
            mat: 'Solid Brass & Steel',
            weight: '3.2 kg',
            key: 'Ultra Key',
            img: 'assets/images/rim-lock.png'
        },
        'vbs': {
            title: 'VBS - Verti Bolt Secure',
            category: 'Verti Bolt',
            desc: 'Unique vertical interlocking bolt system specifically designed for sliding doors and shutters, providing a hook-like grip that cannot be pried apart.',
            mat: 'Cast Iron Base',
            weight: '2.5 kg',
            key: 'Cross Key',
            img: 'assets/images/deadbolt.png'
        }
    };

    const modal = document.getElementById('product-modal');
    const modalClose = document.querySelector('.modal-close');
    const viewBtns = document.querySelectorAll('.view-details-btn');
    
    // Modal Elements
    const mTitle = document.getElementById('modal-title');
    const mCat = document.getElementById('modal-cat');
    const mDesc = document.getElementById('modal-desc');
    const mMat = document.getElementById('modal-mat');
    const mWeight = document.getElementById('modal-weight');
    const mKey = document.getElementById('modal-key');
    const mImg = document.getElementById('modal-img');

    viewBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            const id = card.getAttribute('data-id');
            const data = productData[id];

            // Populate Data
            if(data) {
                mTitle.textContent = data.title;
                mCat.textContent = data.category;
                mDesc.textContent = data.desc;
                mMat.textContent = data.mat;
                mWeight.textContent = data.weight;
                mKey.textContent = data.key;
                mImg.src = data.img;
            }

            // Reset Finish Selector
            document.querySelectorAll('.finish-opt').forEach(opt => opt.classList.remove('active'));
            document.querySelector('.finish-opt[data-finish="spc"]').classList.add('active');
            document.getElementById('finish-label').textContent = 'Silver Powder Coating (SPC)';
            mImg.style.filter = 'drop-shadow(0 20px 30px rgba(0,0,0,0.5)) grayscale(0%)';

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if(e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // --- Finish Selector Logic ---
    const finishOpts = document.querySelectorAll('.finish-opt');
    const finishLabel = document.getElementById('finish-label');

    const finishData = {
        'spc': { name: 'Silver Powder Coating (SPC)', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5)) grayscale(0%) sepia(0%) hue-rotate(0deg)' },
        'ab': { name: 'Antique Brass (AB)', filter: 'drop-shadow(0 20px 30px rgba(197, 160, 89, 0.3)) sepia(80%) hue-rotate(10deg) saturate(150%) brightness(0.9)' },
        'jbm': { name: 'Jet Matte Black (JBM)', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.8)) grayscale(100%) brightness(0.4) contrast(1.2)' }
    };

    finishOpts.forEach(opt => {
        opt.addEventListener('click', () => {
            finishOpts.forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            
            const finish = opt.getAttribute('data-finish');
            finishLabel.textContent = finishData[finish].name;
            
            // Simulate finish change using CSS filters
            mImg.style.transition = 'filter 0.5s ease, transform 0.5s ease';
            mImg.style.transform = 'scale(0.95)';
            setTimeout(() => {
                mImg.style.filter = finishData[finish].filter;
                mImg.style.transform = 'scale(1)';
            }, 250);
        });
    });

    // --- Lightbox Logic ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item img');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            lightboxImg.src = item.src;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    lightbox.addEventListener('click', (e) => {
        if(e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

});
