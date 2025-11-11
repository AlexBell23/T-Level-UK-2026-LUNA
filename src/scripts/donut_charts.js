// Donut Charts with Smooth Fill Animation
document.addEventListener('DOMContentLoaded', function() {
    let chartsAnimated = false;
    let charts = {};

    // Chart configuration
    const chartConfigs = {
        aLevels: {
            id: 'aLevelsChart',
            data: [100],
            backgroundColor: ['#146EB4'],
            labels: ['Classroom-based learning']
        },
        tLevels: {
            id: 'tLevelsChart',
            data: [80, 20],
            backgroundColor: ['#146EB4', '#F9900D'],
            labels: ['Classroom-based learning', 'Work experience']
        },
        apprenticeships: {
            id: 'apprenticeshipsChart',
            data: [20, 80],
            backgroundColor: ['#146EB4', '#F9900D'],
            labels: ['Classroom-based learning', 'Work experience']
        }
    };

    // Create charts with initial 0 values
    function createChart(config) {
        const ctx = document.getElementById(config.id);
        if (!ctx) return null;

        return new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: config.labels,
                datasets: [{
                    data: config.data.map(() => 0), // Start at 0
                    backgroundColor: config.backgroundColor,
                    borderColor: '#FFFFFF',
                    borderWidth: 4,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                cutout: '65%',
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#FFFFFF',
                        bodyColor: '#FFFFFF',
                        borderColor: '#F9900D',
                        borderWidth: 2,
                        padding: 12,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + Math.round(context.parsed) + '%';
                            }
                        }
                    }
                },
                animation: {
                    duration: 0 // Disable default animation, we'll control it manually
                }
            }
        });
    }

    // Initialize all charts
    charts.aLevels = createChart(chartConfigs.aLevels);
    charts.tLevels = createChart(chartConfigs.tLevels);
    charts.apprenticeships = createChart(chartConfigs.apprenticeships);

    // Smooth animation function with easing
    function animateChartSmooth(chart, targetData, duration = 2000, delay = 0) {
        if (!chart) return;

        setTimeout(() => {
            const startData = chart.data.datasets[0].data.slice();
            const startTime = performance.now();

            function easeOutCubic(t) {
                return 1 - Math.pow(1 - t, 3);
            }

            function animate(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easedProgress = easeOutCubic(progress);

                // Update each data point
                chart.data.datasets[0].data = targetData.map((target, index) => {
                    const start = startData[index] || 0;
                    return start + (target - start) * easedProgress;
                });

                // Update chart without triggering its own animation
                chart.update('none');

                // Continue animation if not complete
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    // Ensure final values are exact
                    chart.data.datasets[0].data = targetData;
                    chart.update('none');
                }
            }

            requestAnimationFrame(animate);
        }, delay);
    }

    // Animate all charts with staggered delays
    function animateAllCharts() {
        if (chartsAnimated) return;
        chartsAnimated = true;

        // Animate each chart with a staggered delay for visual effect
        animateChartSmooth(charts.aLevels, chartConfigs.aLevels.data, 2000, 0);
        animateChartSmooth(charts.tLevels, chartConfigs.tLevels.data, 2000, 300);
        animateChartSmooth(charts.apprenticeships, chartConfigs.apprenticeships.data, 2000, 600);

        // Add a pulse effect to the chart containers
        setTimeout(() => {
            document.querySelectorAll('.chart-canvas-wrapper').forEach((wrapper, index) => {
                setTimeout(() => {
                    wrapper.style.animation = 'chartPulse 0.5s ease-out';
                    setTimeout(() => {
                        wrapper.style.animation = '';
                    }, 500);
                }, index * 300);
            });
        }, 100);
    }

    // Intersection Observer for scroll-triggered animation
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateAllCharts();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe the charts container
    const chartsContainer = document.querySelector('.charts-container');
    if (chartsContainer) {
        observer.observe(chartsContainer);
    }

    // Handle theme changes
    const body = document.body;
    const observer2 = new MutationObserver(() => {
        Object.values(charts).forEach(chart => {
            if (chart) {
                // Update border colors based on theme
                const isDark = body.classList.contains('dark-mode');
                chart.data.datasets[0].borderColor = isDark ? '#1a1a1a' : '#FFFFFF';
                chart.update('none');
            }
        });
    });

    observer2.observe(body, { attributes: true, attributeFilter: ['class'] });
});