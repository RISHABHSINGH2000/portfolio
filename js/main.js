/**
 * QA Portfolio - Main JavaScript
 * Author: Rishabh Vijayshankar Singh
 * 
 * This file handles the core functionality of the portfolio:
 * - Navigation toggle for mobile
 * - Smooth scroll navigation
 * - Active section highlighting
 * - Section rendering from data
 */

// ============================================
// DOM Elements
// ============================================
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

// ============================================
// Navigation Toggle (Mobile)
// ============================================
function initNavToggle() {
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.setAttribute(
                'aria-expanded',
                navMenu.classList.contains('active')
            );
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
}


// ============================================
// Smooth Scroll Navigation with Click Animation
// ============================================
function initSmoothScroll() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Add click animation class
            link.classList.add('clicked');
            
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('nav-ripple');
            link.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
                link.classList.remove('clicked');
            }, 600);
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// Active Section Highlighting
// ============================================
function initActiveSection() {
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                updateActiveNavLink(sectionId);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
}

function updateActiveNavLink(sectionId) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });
}


// ============================================
// Section Rendering Utilities
// ============================================

/**
 * Renders content into a section element
 * @param {string} sectionId - The ID of the section to render into
 * @param {string} containerClass - The class of the container within the section
 * @param {string} html - The HTML content to render
 */
function renderSection(sectionId, containerClass, html) {
    const section = document.getElementById(sectionId);
    if (section) {
        const container = section.querySelector(`.${containerClass}`);
        if (container) {
            container.innerHTML = html;
        }
    }
}

/**
 * Creates a card element with title and content
 * @param {string} title - Card title
 * @param {string} content - Card content HTML
 * @param {string} [extraClasses=''] - Additional CSS classes
 * @returns {string} HTML string for the card
 */
function createCard(title, content, extraClasses = '') {
    return `
        <div class="card ${extraClasses}">
            <h3 class="card-title">${title}</h3>
            <div class="card-content">${content}</div>
        </div>
    `;
}

/**
 * Creates a badge element
 * @param {string} text - Badge text
 * @param {string} type - Badge type (critical, major, minor, trivial, high, medium, low)
 * @returns {string} HTML string for the badge
 */
function createBadge(text, type) {
    return `<span class="badge badge-${type}">${text}</span>`;
}

/**
 * Creates a proficiency bar
 * @param {string} level - Proficiency level (beginner, intermediate, advanced, expert)
 * @returns {string} HTML string for the proficiency bar
 */
function createProficiencyBar(level) {
    return `
        <div class="proficiency-bar">
            <div class="proficiency-fill proficiency-${level}"></div>
        </div>
    `;
}


// ============================================
// Portfolio Data Loading
// ============================================

/**
 * Loads and renders portfolio data
 * This function will be called after the data file is loaded
 */
function loadPortfolioData() {
    // Render all sections using the individual data objects
    renderAllSections();
}

/**
 * Renders all sections with the provided data
 */
function renderAllSections() {
    renderAbout();
    renderSkills();
    renderProjects();
    renderExperience();
    renderContact();
}

// Skills Section Renderer
function renderSkills() {
    if (typeof skillsData === 'undefined') return;
    const container = document.querySelector('.skills-grid');
    if (!container) return;
    
    let html = '';
    skillsData.categories.forEach((category, index) => {
        const skillsList = category.skills.map(skill => `
            <div class="skill-item-3d">
                <span class="skill-icon">${skill.icon}</span>
                <div class="skill-info">
                    <span class="skill-name">${skill.name}</span>
                    ${createProficiencyBar(skill.proficiency)}
                </div>
            </div>
        `).join('');
        
        html += `
            <div class="card-3d" style="animation-delay: ${index * 0.1}s">
                <div class="card-glow"></div>
                <div class="card-content-3d">
                    <h3 class="card-title-3d">${category.name}</h3>
                    <div class="skills-list">${skillsList}</div>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

// About Section Renderer
function renderAbout() {
    const container = document.querySelector('.about-container');
    if (!container) return;
    
    const summary = typeof professionalSummary !== 'undefined' ? professionalSummary : 
        "Detail-oriented Quality Assurance Engineer with strong experience in testing real-time communication platforms across Android, iOS, Web, Flutter, and React Native.";
    
    // Get strengths from data or use defaults
    const strengths = typeof strengthsData !== 'undefined' ? strengthsData : [
        { icon: "🧠", title: "Analytical Skills" },
        { icon: "📋", title: "Documentation" },
        { icon: "📱", title: "Cross-Platform" },
        { icon: "🤝", title: "Collaboration" },
        { icon: "🔍", title: "Attention to Detail" },
        { icon: "📚", title: "Quick Learner" }
    ];
    
    // Get platforms from data or use defaults
    const platforms = typeof platformsData !== 'undefined' ? platformsData : [
        { name: "Android", icon: "🤖" },
        { name: "iOS", icon: "🍎" },
        { name: "Web", icon: "🌐" },
        { name: "React Native", icon: "⚛️" }
    ];
    
    container.innerHTML = `
        <div class="about-wrapper">
            <div class="about-card-3d">
                <div class="card-glow"></div>
                <div class="card-content-3d">
                    <div class="about-content">
                        <div class="about-image">
                            <div class="image-frame">
                                <img src="assets/profile.jpg" alt="Rishabh Singh" class="profile-photo" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                                <span class="about-emoji fallback-emoji" style="display:none;">👨‍💻</span>
                            </div>
                        </div>
                        <div class="about-text">
                            <h3 class="about-greeting">Hello! I'm <span class="highlight">Rishabh Singh</span></h3>
                            <p class="about-description">${summary}</p>
                            
                            <h4 class="about-subtitle">Platforms Tested</h4>
                            <div class="platforms-grid">
                                ${platforms.map(p => `
                                    <div class="platform-item">
                                        <span class="platform-icon">${p.icon}</span>
                                        <span class="platform-name">${p.name}</span>
                                    </div>
                                `).join('')}
                            </div>
                            
                            <h4 class="about-subtitle">Professional Strengths</h4>
                            <div class="about-highlights">
                                ${strengths.slice(0, 6).map(s => `
                                    <div class="highlight-item">
                                        <span class="highlight-icon">${s.icon}</span>
                                        <span>${s.title}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Projects Section Renderer
function renderProjects() {
    const container = document.querySelector('.projects-container');
    if (!container) return;
    
    // Use keyProjectsData if available, otherwise use defaults
    const projects = typeof keyProjectsData !== 'undefined' ? keyProjectsData.projects : [
        {
            title: 'Cross-Platform Communication Platform Testing',
            icon: '📱',
            description: 'Comprehensive manual testing across React Web, Android, iOS, Flutter, and React Native.',
            highlights: ['Validated core features including chat, calls, meetings, screen sharing']
        }
    ];
    
    container.innerHTML = `
        <div class="projects-grid-3d">
            ${projects.map((p, i) => `
                <div class="project-card-3d" style="animation-delay: ${i * 0.1}s">
                    <div class="card-glow"></div>
                    <div class="card-content-3d">
                        <div class="project-icon-3d">${p.icon}</div>
                        <h3 class="card-title-3d">${p.title}</h3>
                        <p class="project-desc">${p.description}</p>
                        <ul class="project-highlights">
                            ${p.highlights.map(h => `<li><span class="bullet">▸</span> ${h}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Experience Section Renderer
function renderExperience() {
    if (typeof experienceData === 'undefined') return;
    const container = document.querySelector('.experience-timeline');
    if (!container) return;
    
    let html = '';
    experienceData.projects.forEach((project, index) => {
        const techTags = project.technologies.map(t => `<span class="tech-tag-3d">${t}</span>`).join('');
        const contributions = project.contributions.map(c => `<li>${c}</li>`).join('');
        
        html += `
            <div class="timeline-item-3d" style="animation-delay: ${index * 0.2}s">
                <div class="timeline-marker-3d">
                    <span class="marker-pulse"></span>
                </div>
                <div class="timeline-card-3d">
                    <div class="card-glow"></div>
                    <div class="card-content-3d">
                        <div class="timeline-header">
                            <h3 class="card-title-3d">${project.title}</h3>
                            <span class="timeline-date-3d">${project.duration}</span>
                        </div>
                        <p class="project-context">${project.context}</p>
                        <h4 class="section-subtitle">Key Contributions</h4>
                        <ul class="contributions-list">${contributions}</ul>
                        <div class="tech-tags-3d">${techTags}</div>
                    </div>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

// Bug Reports Section Renderer
function renderBugReports() {
    if (typeof bugReportsData === 'undefined') return;
    const container = document.querySelector('.bug-reports-grid');
    if (!container) return;
    
    let html = '';
    bugReportsData.reports.forEach((bug, index) => {
        const steps = bug.stepsToReproduce.map((s, i) => `<li>${s}</li>`).join('');
        const severityClass = bug.severity === 'critical' ? 'severity-critical' : bug.severity === 'major' ? 'severity-major' : 'severity-minor';
        
        html += `
            <div class="bug-card-3d ${severityClass}" style="animation-delay: ${index * 0.15}s">
                <div class="card-glow"></div>
                <div class="card-content-3d">
                    <div class="bug-header-3d">
                        <span class="bug-id-3d">${bug.id}</span>
                        <div class="bug-badges">
                            ${createBadge(bug.severity, bug.severity)}
                            ${createBadge(bug.priority, bug.priority)}
                        </div>
                    </div>
                    <h3 class="card-title-3d">${bug.title}</h3>
                    <div class="bug-env-3d">
                        <span class="env-icon">💻</span>
                        <span>${bug.environment.platform} | ${bug.environment.browser} | ${bug.environment.version}</span>
                    </div>
                    <div class="bug-section-3d">
                        <h4 class="section-subtitle"><span class="icon">📋</span> Steps to Reproduce</h4>
                        <ol class="steps-list-3d">${steps}</ol>
                    </div>
                    <div class="bug-results-grid">
                        <div class="result-box expected">
                            <h4><span class="icon">✅</span> Expected</h4>
                            <p>${bug.expectedResult}</p>
                        </div>
                        <div class="result-box actual">
                            <h4><span class="icon">❌</span> Actual</h4>
                            <p>${bug.actualResult}</p>
                        </div>
                    </div>
                    <div class="bug-notes-3d">
                        <span class="notes-icon">💡</span>
                        <p>${bug.additionalNotes}</p>
                    </div>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

// Test Cases Section Renderer
function renderTestCases() {
    if (typeof testCasesData === 'undefined') return;
    const container = document.querySelector('.test-cases-container');
    if (!container) return;
    
    let html = '<div class="test-cases-grid">';
    testCasesData.testCases.forEach((tc, index) => {
        const steps = tc.steps.map(s => `
            <tr class="step-row">
                <td class="step-num">${s.stepNumber}</td>
                <td class="step-action">${s.action}</td>
                <td class="step-expected">${s.expectedResult}</td>
            </tr>
        `).join('');
        
        const typeClass = tc.type === 'positive' ? 'type-positive' : tc.type === 'negative' ? 'type-negative' : 'type-edge';
        
        html += `
            <div class="tc-card-3d ${typeClass}" style="animation-delay: ${index * 0.1}s">
                <div class="card-glow"></div>
                <div class="card-content-3d">
                    <div class="tc-header-3d">
                        <span class="tc-id-3d">${tc.id}</span>
                        <div class="tc-badges">
                            ${createBadge(tc.priority, tc.priority)}
                            <span class="tc-type-badge ${tc.type}">${tc.type}</span>
                        </div>
                    </div>
                    <h3 class="card-title-3d">${tc.title}</h3>
                    <p class="tc-module-3d"><span class="icon">📁</span> ${tc.module}</p>
                    <div class="tc-preconditions-3d">
                        <h4 class="section-subtitle"><span class="icon">⚙️</span> Preconditions</h4>
                        <ul>${tc.preconditions.map(p => `<li>${p}</li>`).join('')}</ul>
                    </div>
                    <div class="tc-steps-wrapper">
                        <h4 class="section-subtitle"><span class="icon">📝</span> Test Steps</h4>
                        <table class="tc-steps-table-3d">
                            <thead><tr><th>#</th><th>Action</th><th>Expected Result</th></tr></thead>
                            <tbody>${steps}</tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    });
    html += '</div>';
    container.innerHTML = html;
}

// Test Plan Section Renderer
function renderTestPlan() {
    if (typeof testPlanData === 'undefined') return;
    const container = document.querySelector('.test-plan-document');
    if (!container) return;
    
    const plan = testPlanData.plan;
    const inScope = plan.scope.inScope.map(s => `<li><span class="check">✓</span> ${s}</li>`).join('');
    const outScope = plan.scope.outOfScope.map(s => `<li><span class="cross">✗</span> ${s}</li>`).join('');
    const objectives = plan.objectives.map((o, i) => `<li><span class="num">${i + 1}</span> ${o}</li>`).join('');
    
    container.innerHTML = `
        <div class="test-plan-3d">
            <div class="card-glow"></div>
            <div class="card-content-3d">
                <div class="plan-header-3d">
                    <span class="plan-icon">📋</span>
                    <h3 class="card-title-3d">${plan.title}</h3>
                    <span class="plan-version-badge">v${plan.version}</span>
                </div>
                
                <div class="plan-section-3d objectives-section">
                    <h4 class="section-title-3d"><span class="icon">🎯</span> Objectives</h4>
                    <ul class="objectives-list-3d">${objectives}</ul>
                </div>
                
                <div class="plan-scope-grid-3d">
                    <div class="scope-card in-scope">
                        <div class="scope-header"><span class="icon">✅</span> In Scope</div>
                        <ul>${inScope}</ul>
                    </div>
                    <div class="scope-card out-scope">
                        <div class="scope-header"><span class="icon">❌</span> Out of Scope</div>
                        <ul>${outScope}</ul>
                    </div>
                </div>
                
                <div class="plan-section-3d strategy-section">
                    <h4 class="section-title-3d"><span class="icon">🎯</span> Test Strategy</h4>
                    <p class="strategy-text">${plan.testStrategy.approach}</p>
                    <div class="strategy-tags">
                        ${plan.testStrategy.testTypes.map(t => `<span class="strategy-tag">${t}</span>`).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Automation Section Renderer
function renderAutomation() {
    const container = document.querySelector('.automation-tools');
    if (!container) return;
    
    const tools = [
        { icon: '🌲', title: 'Cypress', desc: 'End-to-end testing framework for web applications.', features: ['Custom commands for chat interactions', 'Network stubbing for offline scenarios', 'Visual regression testing'] },
        { icon: '📮', title: 'Postman', desc: 'API testing and automation platform.', features: ['200+ automated API tests', 'Environment-based configurations', 'Newman CLI for CI/CD'] },
        { icon: '⚙️', title: 'CI/CD Integration', desc: 'Automated testing in deployment pipeline.', features: ['GitHub Actions workflows', 'Automated smoke tests on PRs', 'Slack notifications'] }
    ];
    
    container.innerHTML = `
        <div class="automation-grid-3d">
            ${tools.map((tool, i) => `
                <div class="automation-card-3d" style="animation-delay: ${i * 0.15}s">
                    <div class="card-glow"></div>
                    <div class="card-content-3d">
                        <div class="tool-icon-3d">${tool.icon}</div>
                        <h3 class="card-title-3d">${tool.title}</h3>
                        <p class="tool-desc">${tool.desc}</p>
                        <ul class="tool-features">
                            ${tool.features.map(f => `<li><span class="bullet">▸</span> ${f}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Methodology Section Renderer
function renderMethodology() {
    const container = document.querySelector('.methodology-grid');
    if (!container) return;
    
    const methods = [
        { icon: '🔄', title: 'Agile/Scrum', desc: 'Active participation in 2-week sprints with daily standups, sprint planning, and retrospectives.' },
        { icon: '📊', title: 'Risk-Based Testing', desc: 'Prioritizing test efforts based on business impact and technical complexity.' },
        { icon: '🔍', title: 'Exploratory Testing', desc: 'Session-based exploratory testing to uncover edge cases and usability issues.' },
        { icon: '📝', title: 'BDD Approach', desc: 'Behavior-Driven Development using Gherkin syntax for test scenarios.' }
    ];
    
    container.innerHTML = methods.map((m, i) => `
        <div class="method-card-3d" style="animation-delay: ${i * 0.1}s">
            <div class="card-glow"></div>
            <div class="card-content-3d">
                <div class="method-icon-3d">${m.icon}</div>
                <h3 class="card-title-3d">${m.title}</h3>
                <p class="method-desc">${m.desc}</p>
            </div>
        </div>
    `).join('');
}

// Achievements Section Renderer
function renderAchievements() {
    const container = document.querySelector('.achievements-container');
    if (!container) return;
    
    const achievements = [
        { icon: '🏆', number: '600+', label: 'Bugs Found', desc: 'Including race conditions, memory leaks, and security vulnerabilities' },
        { icon: '📉', number: '40%', label: 'Defect Reduction', desc: 'Reduced production defect escape rate through improved coverage' },
        { icon: '📋', number: '500+', label: 'Test Cases', desc: 'High-quality test cases across different modules' },
        { icon: '♿', number: '92%', label: 'Accessibility Score', desc: 'Improved from 65% through systematic WCAG 2.1 testing' }
    ];
    
    container.innerHTML = `
        <div class="achievements-grid-3d">
            ${achievements.map((a, i) => `
                <div class="achievement-card-3d" style="animation-delay: ${i * 0.1}s">
                    <div class="card-glow"></div>
                    <div class="card-content-3d">
                        <div class="achievement-icon-3d">${a.icon}</div>
                        <div class="achievement-number">${a.number}</div>
                        <h3 class="achievement-label">${a.label}</h3>
                        <p class="achievement-desc">${a.desc}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Work Ethics Section Renderer
function renderWorkEthics() {
    const container = document.querySelector('.work-ethics-list');
    if (!container) return;
    
    const ethics = [
        { icon: '🎯', title: 'Quality First', desc: 'Committed to delivering bug-free software. Never compromise on quality for speed.' },
        { icon: '🤝', title: 'Team Collaboration', desc: 'Strong believer in cross-functional collaboration with developers, designers, and PMs.' },
        { icon: '📚', title: 'Continuous Learning', desc: 'Always staying updated with latest testing tools and industry best practices.' },
        { icon: '💬', title: 'Clear Communication', desc: 'Detailed bug reports, clear documentation, and proactive status updates.' }
    ];
    
    container.innerHTML = `
        <div class="ethics-grid-3d">
            ${ethics.map((e, i) => `
                <div class="ethics-card-3d" style="animation-delay: ${i * 0.1}s">
                    <div class="card-glow"></div>
                    <div class="card-content-3d">
                        <div class="ethics-icon-3d">${e.icon}</div>
                        <h3 class="card-title-3d">${e.title}</h3>
                        <p class="ethics-desc">${e.desc}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Learning Section Renderer
function renderLearning() {
    const container = document.querySelector('.learning-container');
    if (!container) return;
    
    const sections = [
        { icon: '📖', title: 'Currently Learning', items: ['Playwright for cross-browser automation', 'Performance testing with k6', 'AI-assisted testing tools', 'Security testing fundamentals'] },
        { icon: '🎓', title: 'Certifications', items: ['ISTQB Foundation Level', 'Postman API Fundamentals', 'Cypress.io Certification (In Progress)'] },
        { icon: '🌟', title: 'Goals for 2024', items: ['Master performance testing', 'Contribute to open-source', 'Mentor junior QA engineers', 'Speak at QA conferences'] }
    ];
    
    container.innerHTML = `
        <div class="learning-grid-3d">
            ${sections.map((s, i) => `
                <div class="learning-card-3d" style="animation-delay: ${i * 0.15}s">
                    <div class="card-glow"></div>
                    <div class="card-content-3d">
                        <div class="learning-icon-3d">${s.icon}</div>
                        <h3 class="card-title-3d">${s.title}</h3>
                        <ul class="learning-list">
                            ${s.items.map(item => `<li><span class="bullet">▸</span> ${item}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Contact Section Renderer
function renderContact() {
    const container = document.querySelector('.contact-container');
    if (!container) return;
    
    container.innerHTML = `
        <div class="contact-wrapper">
            <div class="contact-layout">
                <!-- Contact Info -->
                <div class="contact-info-card">
                    <div class="card-glow"></div>
                    <div class="card-content-3d">
                        <h3 class="contact-info-title">Contact Information</h3>
                        <p class="contact-info-desc">Feel free to reach out. I'm always open to discussing new projects and opportunities.</p>
                        
                        <div class="contact-details">
                            <div class="contact-item">
                                <span class="contact-icon">📧</span>
                                <div class="contact-text">
                                    <span class="contact-label">Email</span>
                                    <a href="mailto:rs1584013@gmail.com">rs1584013@gmail.com</a>
                                </div>
                            </div>
                            
                            <div class="contact-item">
                                <span class="contact-icon">📍</span>
                                <div class="contact-text">
                                    <span class="contact-label">Location</span>
                                    <span>India</span>
                                </div>
                            </div>
                            
                            <div class="contact-item">
                                <span class="contact-icon">💼</span>
                                <div class="contact-text">
                                    <span class="contact-label">LinkedIn</span>
                                    <a href="https://www.linkedin.com/in/rishabh-singh-7096a6221/" target="_blank">linkedin.com/in/rishabh-singh</a>
                                </div>
                            </div>
                            
                            <div class="contact-item">
                                <span class="contact-icon">🐙</span>
                                <div class="contact-text">
                                    <span class="contact-label">GitHub</span>
                                    <a href="https://github.com/RISHABHSINGH2000" target="_blank">github.com/RISHABHSINGH2000</a>
                                </div>
                            </div>
                        </div>
                        
                        <div class="social-links-row">
                            <a href="https://www.linkedin.com/in/rishabh-singh-7096a6221/" class="social-link linkedin" target="_blank">
                                <span>💼</span>
                            </a>
                            <a href="https://github.com/RISHABHSINGH2000" class="social-link github" target="_blank">
                                <span>🐙</span>
                            </a>
                            <a href="mailto:rs1584013@gmail.com" class="social-link email">
                                <span>📧</span>
                            </a>
                        </div>
                    </div>
                </div>
                
                <!-- Contact Form -->
                <div class="contact-form-card">
                    <div class="card-glow"></div>
                    <div class="card-content-3d">
                        <h3 class="contact-form-title">Send Me a Message</h3>
                        <form class="contact-form" id="contact-form" action="https://formsubmit.co/rs1584013@gmail.com" method="POST">
                            <input type="hidden" name="_subject" value="New Portfolio Contact Message!">
                            <input type="hidden" name="_captcha" value="false">
                            <input type="hidden" name="_template" value="table">
                            
                            <div class="form-group">
                                <label for="name">Your Name</label>
                                <input type="text" id="name" name="name" placeholder="John Doe" required>
                            </div>
                            
                            <div class="form-group">
                                <label for="email">Your Email</label>
                                <input type="email" id="email" name="email" placeholder="john@example.com" required>
                            </div>
                            
                            <div class="form-group">
                                <label for="message">Message</label>
                                <textarea id="message" name="message" rows="5" placeholder="Your message here..." required></textarea>
                            </div>
                            
                            <button type="submit" class="submit-btn">
                                <span class="btn-text">Send Message</span>
                                <span class="btn-icon">🚀</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ============================================
// Typing Animation
// ============================================
function initTypingAnimation() {
    const typingText = document.querySelector('.typing-text');
    const cursor = document.querySelector('.cursor');
    if (!typingText) return;
    
    const name = 'Rishabh Singh';
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;
    
    function type() {
        if (isPaused) {
            setTimeout(type, 2000);
            isPaused = false;
            isDeleting = true;
            return;
        }
        
        if (!isDeleting) {
            // Typing
            typingText.textContent = name.substring(0, charIndex + 1);
            charIndex++;
            
            if (charIndex === name.length) {
                isPaused = true;
                setTimeout(type, 100);
                return;
            }
            setTimeout(type, 100 + Math.random() * 50);
        } else {
            // Deleting
            typingText.textContent = name.substring(0, charIndex - 1);
            charIndex--;
            
            if (charIndex === 0) {
                isDeleting = false;
                setTimeout(type, 500);
                return;
            }
            setTimeout(type, 50);
        }
    }
    
    // Start typing after a short delay
    setTimeout(type, 1000);
}

// ============================================
// Scroll Reveal Animation
// ============================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.section');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Animate cards within the section
                const cards = entry.target.querySelectorAll('.card-3d, .project-card-3d, .timeline-item-3d, .contact-info-card, .contact-form-card, .about-card-3d');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animate-in');
                    }, index * 100);
                });
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => revealObserver.observe(el));
}

// ============================================
// Animated Counters
// ============================================
function initAnimatedCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => counterObserver.observe(stat));
}

function animateCounter(element) {
    const text = element.textContent;
    const hasPlus = text.includes('+');
    const number = parseInt(text.replace(/[^0-9]/g, ''));
    
    if (isNaN(number)) return;
    
    let current = 0;
    const increment = number / 50;
    const duration = 1500;
    const stepTime = duration / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
            current = number;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + (hasPlus ? '+' : '');
    }, stepTime);
}

// ============================================
// Mouse Trail Effect (subtle)
// ============================================
function initMouseTrail() {
    const hero = document.querySelector('.section-hero');
    if (!hero) return;
    
    let trails = [];
    const maxTrails = 8;
    
    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const trail = document.createElement('div');
        trail.className = 'mouse-trail';
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';
        hero.appendChild(trail);
        trails.push(trail);
        
        setTimeout(() => {
            trail.remove();
            trails = trails.filter(t => t !== trail);
        }, 500);
        
        // Limit trails
        if (trails.length > maxTrails) {
            const oldTrail = trails.shift();
            oldTrail.remove();
        }
    });
}

// ============================================
// Parallax Effect on Hero
// ============================================
function initParallax() {
    const hero = document.querySelector('.section-hero');
    const terminal = document.querySelector('.terminal-window');
    const floatingElements = document.querySelectorAll('.test-element');
    
    if (!hero) return;
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroHeight = hero.offsetHeight;
        
        if (scrolled < heroHeight) {
            if (terminal) {
                terminal.style.transform = `translateY(${scrolled * 0.1}px)`;
            }
            floatingElements.forEach((el, i) => {
                el.style.transform = `translateY(${scrolled * (0.05 + i * 0.02)}px)`;
            });
        }
    });
}

// ============================================
// Initialization
// ============================================
function init() {
    initNavToggle();
    initSmoothScroll();
    initActiveSection();
    loadPortfolioData();
    initTypingAnimation();
    initScrollReveal();
    initAnimatedCounters();
    initMouseTrail();
    initParallax();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Export functions for testing (if in module environment)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        renderSection,
        createCard,
        createBadge,
        createProficiencyBar,
        updateActiveNavLink
    };
}
