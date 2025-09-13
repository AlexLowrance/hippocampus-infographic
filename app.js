// Enhanced Hippocampus Infographic JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Chart.js default configuration
    Chart.defaults.font.family = 'var(--font-family-base)';
    Chart.defaults.color = 'var(--color-text-secondary)';
    
    // Chart colors from design system
    const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];
    
    // Initialize all charts
    initializeCharts();
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Trigger specific animations based on the section
                const factNumber = entry.target.dataset.fact;
                if (factNumber) {
                    triggerFactAnimation(factNumber);
                }
            }
        });
    }, observerOptions);

    // Observe all fact sections
    const factSections = document.querySelectorAll('.fact-section');
    factSections.forEach(section => {
        observer.observe(section);
    });

    // Smooth scrolling for scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const firstFact = document.querySelector('.fact-section');
            if (firstFact) {
                firstFact.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // Initialize all Chart.js charts
    function initializeCharts() {
        createNeurogenesisChart();
        createTimelineChart();
        createMemoryStrengthChart();
        createPlaceCellChart();
        createVisualControlChart();
        createThetaWavesChart();
        createThetaComparisonChart();
        createMemorySuccessChart();
    }

    // Neurogenesis Rates Chart
    function createNeurogenesisChart() {
        const ctx = document.getElementById('neurogenesisChart');
        if (!ctx) return;
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Hippocampus (Normal)', 'Other Brain Regions', 'Hippocampus (Exercise)'],
                datasets: [{
                    label: 'New Neurons per Day',
                    data: [700, 0, 1400],
                    backgroundColor: [chartColors[0], chartColors[2], chartColors[1]],
                    borderColor: [chartColors[0], chartColors[2], chartColors[1]],
                    borderWidth: 2,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.parsed.y + ' neurons/day';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Neurons per Day'
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutBounce'
                }
            }
        });
    }

    // Neuron Development Timeline Chart
    function createTimelineChart() {
        const ctx = document.getElementById('timelineChart');
        if (!ctx) return;
        
        const timelineData = [
            {stage: 'Stem Cell', days: 0, description: 'Quiescent radial glia'},
            {stage: 'Proliferation', days: 3, description: 'Active division'},
            {stage: 'Migration', days: 7, description: 'Moving to position'},
            {stage: 'Differentiation', days: 14, description: 'Becoming neurons'},
            {stage: 'Integration', days: 28, description: 'Connecting to circuits'},
            {stage: 'Mature', days: 56, description: 'Fully functional'}
        ];
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: timelineData.map(d => `${d.stage}\n(Day ${d.days})`),
                datasets: [{
                    label: 'Development Stage',
                    data: timelineData.map((d, i) => ({x: d.days, y: i + 1})),
                    backgroundColor: chartColors[0],
                    borderColor: chartColors[0],
                    borderWidth: 3,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 8,
                    pointHoverRadius: 12
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            title: function(context) {
                                const index = context[0].dataIndex;
                                return timelineData[index].stage;
                            },
                            label: function(context) {
                                const index = context.dataIndex;
                                return [
                                    `Day ${timelineData[index].days}`,
                                    timelineData[index].description
                                ];
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Days'
                        }
                    },
                    y: {
                        display: false
                    }
                },
                animation: {
                    duration: 2500
                }
            }
        });
    }

    // Memory Strength Comparison Chart
    function createMemoryStrengthChart() {
        const ctx = document.getElementById('memoryStrengthChart');
        if (!ctx) return;
        
        const memoryData = [
            {day: 1, traditional: 100, new: 100},
            {day: 2, traditional: 85, new: 120},
            {day: 3, traditional: 72, new: 145},
            {day: 4, traditional: 61, new: 170},
            {day: 5, traditional: 52, new: 200},
            {day: 6, traditional: 44, new: 235},
            {day: 7, traditional: 37, new: 275}
        ];
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: memoryData.map(d => `Day ${d.day}`),
                datasets: [{
                    label: 'Traditional Model (Fading)',
                    data: memoryData.map(d => d.traditional),
                    borderColor: chartColors[2],
                    backgroundColor: chartColors[2] + '20',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }, {
                    label: 'New Model (Expanding)',
                    data: memoryData.map(d => d.new),
                    borderColor: chartColors[0],
                    backgroundColor: chartColors[0] + '20',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Memory Strength (%)'
                        }
                    }
                },
                animation: {
                    duration: 2000
                }
            }
        });
    }

    // Place Cell Firing Patterns Chart
    function createPlaceCellChart() {
        const ctx = document.getElementById('placeCellChart');
        if (!ctx) return;
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Day 1', 'Day 3', 'Day 7'],
                datasets: [{
                    label: 'Place Cell Activity (%)',
                    data: [45, 67, 89],
                    backgroundColor: [chartColors[0], chartColors[1], chartColors[4]],
                    borderColor: [chartColors[0], chartColors[1], chartColors[4]],
                    borderWidth: 2,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        title: {
                            display: true,
                            text: 'Activity Level (%)'
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutBounce'
                }
            }
        });
    }

    // Visual Control Pie Chart
    function createVisualControlChart() {
        const ctx = document.getElementById('visualControlChart');
        if (!ctx) return;
        
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Hippocampus Guided', 'Automatic Scanning', 'Random Exploration'],
                datasets: [{
                    data: [60, 25, 15],
                    backgroundColor: [chartColors[0], chartColors[1], chartColors[2]],
                    borderColor: [chartColors[0], chartColors[1], chartColors[2]],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                },
                animation: {
                    duration: 2000
                }
            }
        });
    }

    // Theta Waves Chart
    function createThetaWavesChart() {
        const ctx = document.getElementById('thetaWavesChart');
        if (!ctx) return;
        
        // Generate theta wave data
        const thetaData = [];
        for (let i = 0; i <= 300; i += 5) {
            const value = Math.sin((i * Math.PI) / 25) * (8 + Math.random() * 2); // 4-12 Hz range
            thetaData.push({x: i, y: value});
        }
        
        new Chart(ctx, {
            type: 'line',
            data: {
                datasets: [{
                    label: 'Theta Waves (4-12 Hz)',
                    data: thetaData,
                    borderColor: chartColors[0],
                    backgroundColor: chartColors[0] + '20',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        type: 'linear',
                        title: {
                            display: true,
                            text: 'Time (ms)'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Amplitude (µV)'
                        }
                    }
                },
                animation: {
                    duration: 3000
                }
            }
        });
    }

    // Theta Comparison Chart
    function createThetaComparisonChart() {
        const ctx = document.getElementById('thetaComparisonChart');
        if (!ctx) return;
        
        const normalTheta = [];
        const disruptedTheta = [];
        
        for (let i = 0; i <= 300; i += 10) {
            normalTheta.push({x: i, y: Math.sin((i * Math.PI) / 25) * 8});
            disruptedTheta.push({x: i, y: Math.sin((i * Math.PI) / 40) * 3 + Math.random() * 2});
        }
        
        new Chart(ctx, {
            type: 'line',
            data: {
                datasets: [{
                    label: 'Normal Theta',
                    data: normalTheta,
                    borderColor: chartColors[0],
                    backgroundColor: chartColors[0] + '20',
                    borderWidth: 3,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 0
                }, {
                    label: 'Disrupted Theta',
                    data: disruptedTheta,
                    borderColor: chartColors[2],
                    backgroundColor: chartColors[2] + '20',
                    borderWidth: 3,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    x: {
                        type: 'linear',
                        title: {
                            display: true,
                            text: 'Time (ms)'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Amplitude (µV)'
                        }
                    }
                },
                animation: {
                    duration: 2500
                }
            }
        });
    }

    // Memory Success Rate Chart
    function createMemorySuccessChart() {
        const ctx = document.getElementById('memorySuccessChart');
        if (!ctx) return;
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Normal Theta', 'Disrupted Theta'],
                datasets: [{
                    label: 'Memory Formation Success Rate',
                    data: [95, 45],
                    backgroundColor: [chartColors[0], chartColors[2]],
                    borderColor: [chartColors[0], chartColors[2]],
                    borderWidth: 2,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        title: {
                            display: true,
                            text: 'Success Rate (%)'
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutBounce'
                }
            }
        });
    }

    // Enhanced animations for each fact
    function triggerFactAnimation(factNumber) {
        const section = document.querySelector(`[data-fact="${factNumber}"]`);
        if (!section) return;

        switch(factNumber) {
            case '1':
                enhanceNeurogenesisAnimation(section);
                break;
            case '2':
                enhanceMemoryAnimation(section);
                break;
            case '3':
                enhanceEyeTrackingAnimation(section);
                break;
            case '4':
                enhanceThetaAnimation(section);
                break;
        }
    }

    function enhanceNeurogenesisAnimation(section) {
        // Animate brain cross-section
        const hippocampusLocation = section.querySelector('.hippocampus-location');
        if (hippocampusLocation) {
            setTimeout(() => {
                hippocampusLocation.style.animationDuration = '1s';
                hippocampusLocation.style.animationIterationCount = '3';
            }, 500);
        }
    }

    function enhanceMemoryAnimation(section) {
        // Animate network diagram regions
        const regions = section.querySelectorAll('.region');
        regions.forEach((region, index) => {
            setTimeout(() => {
                region.style.transform = 'scale(1.1)';
                region.style.boxShadow = `0 0 20px ${chartColors[0]}`;
                
                setTimeout(() => {
                    region.style.transform = 'scale(1)';
                    region.style.boxShadow = 'none';
                }, 300);
            }, index * 400);
        });

        // Animate connections
        const connections = section.querySelectorAll('.connection');
        setTimeout(() => {
            connections.forEach((connection, index) => {
                setTimeout(() => {
                    connection.style.opacity = '1';
                    connection.style.boxShadow = `0 0 10px ${chartColors[0]}`;
                }, index * 200);
            });
        }, 800);
    }

    function enhanceEyeTrackingAnimation(section) {
        // Animate heatmap points
        const heatmapPoints = section.querySelectorAll('.heatmap-point');
        heatmapPoints.forEach((point, index) => {
            setTimeout(() => {
                point.style.animationDuration = '1s';
                point.style.animationIterationCount = '3';
            }, index * 300);
        });

        // Animate neural pathway
        const pathway = section.querySelector('.neural-pathway');
        if (pathway) {
            setTimeout(() => {
                pathway.style.animationDuration = '1s';
                pathway.style.backgroundSize = '200% 100%';
            }, 1000);
        }
    }

    function enhanceThetaAnimation(section) {
        // Add visual feedback to indicate theta timing
        const visualContainers = section.querySelectorAll('.visual-container');
        visualContainers.forEach((container, index) => {
            setTimeout(() => {
                container.style.borderColor = chartColors[0];
                container.style.boxShadow = `0 0 15px ${chartColors[0]}40`;
                
                setTimeout(() => {
                    container.style.borderColor = 'var(--color-border)';
                    container.style.boxShadow = 'var(--shadow-sm)';
                }, 500);
            }, index * 600);
        });
    }

    // Add parallax effect to hero section
    const heroSection = document.querySelector('.hero-section');
    const brainVisual = document.querySelector('.brain-visual');
    
    if (heroSection && brainVisual) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            
            if (scrolled < window.innerHeight) {
                brainVisual.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
            }
        });
    }

    // Add counter animation for statistics
    function animateCounter(element, target, suffix = '') {
        const start = 0;
        const increment = target / 100;
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (suffix === '%') {
                element.textContent = Math.floor(current) + suffix;
            } else if (suffix === ' Hz') {
                element.textContent = Math.floor(current) + suffix;
            } else {
                element.textContent = '~' + Math.floor(current);
            }
        }, 20);
    }

    // Trigger counter animations when stats become visible
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('.stat-number');
                const text = statNumber.textContent;
                
                if (text.includes('700')) {
                    animateCounter(statNumber, 700, '');
                } else if (text.includes('300')) {
                    animateCounter(statNumber, 300, '%');
                } else if (text.includes('60')) {
                    animateCounter(statNumber, 60, '%');
                } else if (text.includes('4-12')) {
                    // Special case for frequency range
                    let current = 4;
                    const timer = setInterval(() => {
                        if (current < 12) {
                            current += 0.2;
                            statNumber.textContent = Math.floor(current) + '-12 Hz';
                        } else {
                            statNumber.textContent = '4-12 Hz';
                            clearInterval(timer);
                        }
                    }, 50);
                }
                
                statObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-highlight').forEach(stat => {
        statObserver.observe(stat);
    });

    // Add hover effects for fact sections
    factSections.forEach(section => {
        section.addEventListener('mouseenter', () => {
            section.style.transform = 'translateY(-5px)';
            section.style.transition = 'transform 0.3s ease-out';
        });
        
        section.addEventListener('mouseleave', () => {
            section.style.transform = 'translateY(0)';
        });
    });

    // Interactive region tooltips
    const regions = document.querySelectorAll('.region');
    regions.forEach(region => {
        region.addEventListener('click', () => {
            const regionName = region.textContent;
            const descriptions = {
                'CA1': 'Output region of hippocampus, crucial for memory retrieval',
                'CA3': 'Pattern completion region, stores memory patterns',
                'Dentate Gyrus': 'Input region, site of adult neurogenesis',
                'Subiculum': 'Major output structure, connects to other brain regions'
            };
            
            // Create and show tooltip
            const tooltip = document.createElement('div');
            tooltip.className = 'region-tooltip';
            tooltip.textContent = descriptions[regionName] || 'Hippocampal subregion';
            tooltip.style.cssText = `
                position: absolute;
                background: var(--color-text);
                color: var(--color-surface);
                padding: var(--space-8) var(--space-12);
                border-radius: var(--radius-base);
                font-size: var(--font-size-sm);
                max-width: 200px;
                z-index: 1000;
                bottom: 100%;
                left: 50%;
                transform: translateX(-50%);
                margin-bottom: var(--space-8);
                animation: fadeIn 0.3s ease;
            `;
            
            const fadeInKeyframes = `
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateX(-50%) translateY(10px); }
                    to { opacity: 1; transform: translateX(-50%) translateY(0); }
                }
            `;
            
            if (!document.querySelector('#tooltip-styles')) {
                const style = document.createElement('style');
                style.id = 'tooltip-styles';
                style.textContent = fadeInKeyframes;
                document.head.appendChild(style);
            }
            
            region.style.position = 'relative';
            region.appendChild(tooltip);
            
            setTimeout(() => {
                if (tooltip.parentElement) {
                    tooltip.parentElement.removeChild(tooltip);
                }
            }, 3000);
        });
    });

    // Add anatomy section animation
    const anatomyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const anatomyItems = entry.target.querySelectorAll('.anatomy-item');
                anatomyItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 200);
                });
            }
        });
    }, { threshold: 0.3 });

    const anatomyShowcase = document.querySelector('.anatomy-showcase');
    if (anatomyShowcase) {
        // Set initial state
        const anatomyItems = anatomyShowcase.querySelectorAll('.anatomy-item');
        anatomyItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'all 0.6s ease-out';
        });
        
        anatomyObserver.observe(anatomyShowcase);
    }

    console.log('🧠 Enhanced Hippocampus infographic loaded with charts and visualizations!');
});