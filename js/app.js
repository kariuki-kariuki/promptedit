// Main Application Entry Point
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Initialize Animations
    animations.initLoader();
    animations.initNavbarScroll();
    animations.initScrollReveals();
    animations.initTilt();
    animations.initMagneticButtons();

    // Render Dynamic Content
    renderTrustedPlatforms();
    renderAITools();
    renderPricing();
    renderTestimonials();
    renderFAQ();
});

// Render Trusted Platforms Rail
function renderTrustedPlatforms() {
    const rail = document.getElementById('logo-rail');
    if (!rail) return;

    // Double the logos for seamless loop
    const logos = [...trustedPlatforms, ...trustedPlatforms];
    
    rail.innerHTML = logos.map(platform => `
        <div class="flex-shrink-0 flex items-center justify-center grayscale hover:grayscale-0 hover:scale-110 transition-all duration-300 mx-12">
            <span class="text-2xl font-bold text-slate-500 hover:text-white transition-colors">${platform.name}</span>
        </div>
    `).join('');
}

// Render AI Tools Bento Grid
function renderAITools() {
    const grid = document.getElementById('tools-grid');
    if (!grid) return;

    grid.innerHTML = aiTools.map(tool => `
        <div class="glass-card rounded-3xl p-8 flex flex-col justify-between group reveal relative overflow-hidden ${tool.size === 'large' ? 'md:col-span-2 md:row-span-2' : tool.size === 'medium' ? 'md:col-span-2' : ''}" data-tilt>
            <div class="absolute inset-0 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
            <div>
                <div class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <i data-lucide="${tool.icon}" class="w-6 h-6 text-accent-highlight"></i>
                </div>
                <h3 class="text-2xl font-bold mb-4 font-heading">${tool.title}</h3>
                <p class="text-slate-400 text-sm leading-relaxed mb-6">${tool.description}</p>
            </div>
            <div class="flex flex-wrap gap-2 mt-auto">
                ${tool.tags.map(tag => `<span class="px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold uppercase tracking-widest text-slate-500 border border-white/5">${tag}</span>`).join('')}
            </div>
        </div>
    `).join('');
    
    // Re-initialize icons for new content
    lucide.createIcons();
}

// Render Pricing Plans
function renderPricing() {
    const container = document.getElementById('pricing-grid');
    if (!container) return;

    container.innerHTML = pricingPlans.map(plan => `
        <div class="glass-card rounded-[2.5rem] p-10 flex flex-col reveal ${plan.featured ? 'border-accent-primary/50 relative scale-105 z-10' : ''}" data-tilt>
            ${plan.featured ? '<span class="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-primary text-white text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full shadow-[0_0_20px_rgba(124,58,237,0.5)]">Recommended</span>' : ''}
            <div class="mb-8">
                <h3 class="text-xl font-bold mb-2 font-heading">${plan.name}</h3>
                <div class="flex items-baseline gap-1 mb-4">
                    <span class="text-5xl font-bold font-heading">${plan.price}</span>
                    <span class="text-slate-500">${plan.period || ''}</span>
                </div>
                <p class="text-slate-400 text-sm">${plan.description}</p>
            </div>
            <ul class="space-y-4 mb-10">
                ${plan.features.map(feature => `
                    <li class="flex items-center gap-3 text-sm text-slate-300">
                        <i data-lucide="check" class="w-4 h-4 text-accent-success"></i>
                        ${feature}
                    </li>
                `).join('')}
            </ul>
            <button class="mt-auto w-full py-4 rounded-2xl font-bold text-sm transition-all ${plan.featured ? 'bg-accent-primary text-white shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]' : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'}">
                ${plan.cta}
            </button>
        </div>
    `).join('');
    
    lucide.createIcons();
}

// Render Testimonials
function renderTestimonials() {
    const container = document.getElementById('testimonials-container');
    if (!container) return;

    container.innerHTML = testimonials.map(t => `
        <div class="glass-card rounded-3xl p-8 min-w-[300px] md:min-w-[400px] reveal flex flex-col" data-tilt>
            <div class="flex items-center gap-4 mb-6">
                <img src="${t.avatar}" alt="${t.name}" class="w-12 h-12 rounded-full border-2 border-accent-primary/30">
                <div>
                    <h4 class="font-bold text-sm">${t.name}</h4>
                    <p class="text-xs text-slate-500">${t.role}</p>
                </div>
            </div>
            <p class="text-slate-300 text-sm leading-relaxed mb-6 italic">"${t.content}"</p>
            <div class="mt-auto pt-4 border-t border-white/5 flex justify-between items-center">
                <div class="flex gap-1">
                    ${[1,2,3,4,5].map(() => `<i data-lucide="star" class="w-3 h-3 fill-accent-highlight text-accent-highlight"></i>`).join('')}
                </div>
                <div class="flex gap-1">
                    <div class="w-1 h-3 bg-accent-primary/30 rounded-full animate-pulse"></div>
                    <div class="w-1 h-5 bg-accent-primary/50 rounded-full animate-pulse" style="animation-delay: 0.2s"></div>
                    <div class="w-1 h-4 bg-accent-primary/40 rounded-full animate-pulse" style="animation-delay: 0.1s"></div>
                </div>
            </div>
        </div>
    `).join('');
    
    lucide.createIcons();
}

// Render FAQ
function renderFAQ() {
    const container = document.getElementById('faq-container');
    if (!container) return;

    container.innerHTML = faqs.map((faq, index) => `
        <div class="reveal border-b border-white/5 group">
            <button class="w-full py-6 flex items-center justify-between text-left focus:outline-none faq-toggle">
                <span class="text-lg font-medium group-hover:text-accent-highlight transition-colors">${faq.question}</span>
                <i data-lucide="plus" class="w-5 h-5 text-slate-500 group-hover:text-white transition-all transform faq-icon"></i>
            </button>
            <div class="max-h-0 overflow-hidden transition-all duration-300 ease-in-out faq-answer">
                <p class="pb-6 text-slate-400 leading-relaxed text-sm">
                    ${faq.answer}
                </p>
            </div>
        </div>
    `).join('');
    
    // Add FAQ toggling logic
    document.querySelectorAll('.faq-toggle').forEach(button => {
        button.addEventListener('click', () => {
            const answer = button.nextElementSibling;
            const icon = button.querySelector('.faq-icon');
            
            // Close other FAQs
            document.querySelectorAll('.faq-answer').forEach(other => {
                if (other !== answer) {
                    other.style.maxHeight = null;
                    other.previousElementSibling.querySelector('.faq-icon').classList.remove('rotate-45');
                }
            });

            // Toggle current
            if (answer.style.maxHeight) {
                answer.style.maxHeight = null;
                icon.classList.remove('rotate-45');
            } else {
                answer.style.maxHeight = answer.scrollHeight + "px";
                icon.classList.add('rotate-45');
            }
        });
    });

    lucide.createIcons();
}
