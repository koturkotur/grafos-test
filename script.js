document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initNavToggle();
    initFormSummary();
    initFileUpload();
    initSmoothScroll();
});

function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .product-card, .form-panel, .form-summary').forEach(el => {
        observer.observe(el);
    });
}

function initNavToggle() {
    const toggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (!toggle || !navLinks) return;
    
    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        navLinks.classList.toggle('nav-links--open');
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            navLinks.classList.remove('nav-links--open');
        });
    });
}

function initFormSummary() {
    const form = document.getElementById('orderForm');
    if (!form) return;
    
    const productSelect = document.getElementById('product');
    const printRadios = document.querySelectorAll('input[name="printType"]');
    const qtyInput = document.getElementById('quantity');
    
    const summaryProduct = document.getElementById('summaryProduct');
    const summaryPrint = document.getElementById('summaryPrint');
    const summaryQty = document.getElementById('summaryQty');
    
    function updateSummary() {
        if (summaryProduct && productSelect) {
            summaryProduct.textContent = productSelect.options[productSelect.selectedIndex]?.text || '-';
        }
        
        if (summaryPrint) {
            const checked = document.querySelector('input[name="printType"]:checked');
            summaryPrint.textContent = checked ? checked.value.charAt(0).toUpperCase() + checked.value.slice(1) : '-';
        }
        
        if (summaryQty && qtyInput) {
            summaryQty.textContent = qtyInput.value || '-';
        }
    }
    
    productSelect?.addEventListener('change', updateSummary);
    printRadios.forEach(radio => radio.addEventListener('change', updateSummary));
    qtyInput?.addEventListener('input', updateSummary);
    
    updateSummary();
}

function initFileUpload() {
    const upload = document.getElementById('fileUpload');
    const input = document.getElementById('files');
    const list = document.getElementById('fileList');
    
    if (!upload || !input || !list) return;
    
    const files = [];
    
    upload.addEventListener('dragover', (e) => {
        e.preventDefault();
        upload.classList.add('dragover');
    });
    
    upload.addEventListener('dragleave', () => {
        upload.classList.remove('dragover');
    });
    
    upload.addEventListener('drop', (e) => {
        e.preventDefault();
        upload.classList.remove('dragover');
        
        if (e.dataTransfer.files.length) {
            addFiles(e.dataTransfer.files);
        }
    });
    
    input.addEventListener('change', () => {
        if (input.files.length) {
            addFiles(input.files);
        }
    });
    
    function addFiles(newFiles) {
        Array.from(newFiles).forEach(file => {
            files.push(file);
            renderFile(file, files.length - 1);
        });
    }
    
    function renderFile(file, index) {
        const item = document.createElement('div');
        item.className = 'file-item';
        item.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4V12C2 13.1 2.9 14 4 14H12C13.1 14 14 13.1 14 12V4C14 2.9 13.1 2 12 2H4C2.9 2 2 2.9 2 4Z" stroke="currentColor" stroke-width="1.5"/>
                <path d="M5 8H11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <span>${file.name}</span>
            <button type="button" class="file-item-remove" aria-label="Ukloni">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
            </button>
        `;
        
        item.querySelector('.file-item-remove').addEventListener('click', () => {
            files.splice(index, 1);
            item.remove();
        });
        
        list.appendChild(item);
    }
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

const style = document.createElement('style');
style.textContent = `
    .nav-links--open {
        display: flex !important;
        position: fixed;
        top: 72px;
        left: 0;
        right: 0;
        background: white;
        flex-direction: column;
        padding: 1.5rem;
        gap: 1rem;
        border-bottom: 1px solid var(--gray-200);
        z-index: 999;
    }
    
    .nav-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .nav-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .nav-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(5px, -5px);
    }
`;
document.head.appendChild(style);
