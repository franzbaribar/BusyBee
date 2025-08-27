// ====== CORE APPLICATION STATE ======
        let appState = {
            sidebarCollapsed: false,
            energyMode: false,
            focusMode: false,
            highContrast: false,
            resourceMonitor: false,
            currentPage: 'dashboard',
            notifications: [],
            tasks: [
                { id: 1, title: 'Design cosmic UI components', completed: false, priority: 'high', project: 'Stellar Design', dueDate: 'Today' },
                { id: 2, title: 'Implement accessibility features', completed: true, priority: 'medium', project: 'Universal Access', dueDate: 'Completed' },
                { id: 3, title: 'Optimize performance metrics', completed: false, priority: 'low', project: 'Performance', dueDate: 'Tomorrow' }
            ],
            resourceUsage: {
                cpu: 45,
                memory: 62,
                storage: 28,
                network: 15
            }
        };
        
        // ====== ACCESSIBILITY FEATURES ======
        
        // Live region announcements
        function announceToScreenReader(message) {
            const liveRegion = document.getElementById('live-region');
            liveRegion.textContent = message;
            setTimeout(() => {
                liveRegion.textContent = '';
            }, 1000);
        }
        
        // Focus management
        function trapFocus(element) {
            const focusableElements = element.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            const firstFocusableElement = focusableElements[0];
            const lastFocusableElement = focusableElements[focusableElements.length - 1];
            
            element.addEventListener('keydown', (e) => {
                if (e.key === 'Tab') {
                    if (e.shiftKey) {
                        if (document.activeElement === firstFocusableElement) {
                            lastFocusableElement.focus();
                            e.preventDefault();
                        }
                    } else {
                        if (document.activeElement === lastFocusableElement) {
                            firstFocusableElement.focus();
                            e.preventDefault();
                        }
                    }
                }
            });
        }
        
        // ====== SUSTAINABILITY FEATURES ======
        
        // Energy saving mode
        function toggleEnergyMode() {
            appState.energyMode = !appState.energyMode;
            const btn = document.getElementById('energy-mode');
            const body = document.body;
            
            if (appState.energyMode) {
                body.classList.add('energy-saving');
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                announceToScreenReader('Energy saving mode activated');
            } else {
                body.classList.remove('energy-saving');
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
                announceToScreenReader('Energy saving mode deactivated');
            }
            
            // Simulate energy savings
            updateResourceUsage();
        }
        
        // Focus mode for deep work
        function toggleFocusMode() {
            appState.focusMode = !appState.focusMode;
            const btn = document.getElementById('focus-mode');
            const body = document.body;
            
            if (appState.focusMode) {
                body.classList.add('focus-mode');
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                announceToScreenReader('Focus mode activated - distractions minimized');
            } else {
                body.classList.remove('focus-mode');
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
                announceToScreenReader('Focus mode deactivated');
            }
        }
        
        // High contrast mode
        function toggleHighContrast() {
            appState.highContrast = !appState.highContrast;
            const btn = document.getElementById('high-contrast');
            const body = document.body;
            
            if (appState.highContrast) {
                body.classList.add('high-contrast');
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                announceToScreenReader('High contrast mode activated');
            } else {
                body.classList.remove('high-contrast');
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
                announceToScreenReader('High contrast mode deactivated');
            }
        }
        
        // Resource monitoring
        function toggleResourceMonitor() {
            appState.resourceMonitor = !appState.resourceMonitor;
            const btn = document.getElementById('resource-monitor');
            const panel = document.getElementById('resource-monitor-panel');
            
            if (appState.resourceMonitor) {
                panel.classList.add('active');
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                announceToScreenReader('Resource monitor activated');
                startResourceMonitoring();
            } else {
                panel.classList.remove('active');
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
                announceToScreenReader('Resource monitor deactivated');
                stopResourceMonitoring();
            }
        }
        
        let resourceInterval;
        
        function startResourceMonitoring() {
            resourceInterval = setInterval(updateResourceUsage, 2000);
        }
        
        function stopResourceMonitoring() {
            if (resourceInterval) {
                clearInterval(resourceInterval);
            }
        }
        
        function updateResourceUsage() {
            // Simulate realistic resource usage changes
            if (appState.energyMode) {
                appState.resourceUsage.cpu = Math.max(20, appState.resourceUsage.cpu - Math.random() * 10);
                appState.resourceUsage.memory = Math.max(30, appState.resourceUsage.memory - Math.random() * 8);
            } else {
                appState.resourceUsage.cpu = Math.min(90, Math.max(20, appState.resourceUsage.cpu + (Math.random() - 0.5) * 20));
                appState.resourceUsage.memory = Math.min(85, Math.max(30, appState.resourceUsage.memory + (Math.random() - 0.5) * 15));
            }
            
            appState.resourceUsage.storage = Math.min(95, Math.max(10, appState.resourceUsage.storage + (Math.random() - 0.5) * 2));
            appState.resourceUsage.network = Math.min(80, Math.max(5, appState.resourceUsage.network + (Math.random() - 0.5) * 25));
            
            // Update UI
            document.getElementById('cpu-usage').style.width = appState.resourceUsage.cpu + '%';
            document.getElementById('memory-usage').style.width = appState.resourceUsage.memory + '%';
            document.getElementById('storage-usage').style.width = appState.resourceUsage.storage + '%';
            document.getElementById('network-usage').style.width = appState.resourceUsage.network + '%';
            
            // Update text values
            const resourceItems = document.querySelectorAll('.resource-item');
            resourceItems[0].lastElementChild.textContent = Math.round(appState.resourceUsage.cpu) + '%';
            resourceItems[1].lastElementChild.textContent = Math.round(appState.resourceUsage.memory) + '%';
            resourceItems[2].lastElementChild.textContent = Math.round(appState.resourceUsage.storage) + '%';
            resourceItems[3].lastElementChild.textContent = Math.round(appState.resourceUsage.network) + '%';
        }
        
        // ====== NAVIGATION & UI MANAGEMENT ======
        
        function toggleSidebar() {
            appState.sidebarCollapsed = !appState.sidebarCollapsed;
            const sidebar = document.getElementById('sidebar');
            
            if (window.innerWidth <= 1024) {
                sidebar.classList.toggle('open');
            } else {
                sidebar.classList.toggle('collapsed');
            }
            
            announceToScreenReader(appState.sidebarCollapsed ? 'Sidebar collapsed' : 'Sidebar expanded');
        }
        
        function switchPage(pageId) {
            // Hide all page views
            document.querySelectorAll('.page-view').forEach(view => {
                view.style.display = 'none';
            });
            
            // Show selected page
            document.getElementById(pageId + '-view').style.display = 'block';
            
            // Update navigation
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
                item.removeAttribute('aria-current');
            });
            
            const activeNavItem = document.querySelector(`[data-page="${pageId}"]`);
            activeNavItem.classList.add('active');
            activeNavItem.setAttribute('aria-current', 'page');
            
            appState.currentPage = pageId;
            announceToScreenReader(`Navigated to ${pageId} page`);
        }
        
        // Task management
        function toggleTask(taskId) {
            const task = appState.tasks.find(t => t.id === taskId);
            if (task) {
                task.completed = !task.completed;
                announceToScreenReader(`Task ${task.completed ? 'completed' : 'reopened'}: ${task.title}`);
                renderTasks();
            }
        }
        
        function renderTasks() {
            // This would update the task display in a real application
            // For demo purposes, we'll just update the existing task states
        }
        
        // Keyboard shortcuts
        function handleGlobalKeydown(e) {
            // Handle keyboard shortcuts
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case 'b':
                        e.preventDefault();
                        toggleSidebar();
                        break;
                    case 'k':
                        e.preventDefault();
                        document.getElementById('search-input').focus();
                        break;
                    case 'n':
                        e.preventDefault();
                        // Add new task functionality would go here
                        announceToScreenReader('Add new task dialog opened');
                        break;
                    case 'f':
                        e.preventDefault();
                        toggleFocusMode();
                        break;
                    case 'e':
                        e.preventDefault();
                        toggleEnergyMode();
                        break;
                }
            } else if (e.key === '?') {
                e.preventDefault();
                toggleShortcutsHelp();
            } else if (e.key === 'Escape') {
                // Close any open dialogs
                document.getElementById('shortcuts-help').style.display = 'none';
            }
        }
        
        function toggleShortcutsHelp() {
            const help = document.getElementById('shortcuts-help');
            if (help.style.display === 'block' || help.classList.contains('active')) {
                help.style.display = 'none';
                help.classList.remove('active');
            } else {
                help.style.display = 'block';
                help.classList.add('active');
                trapFocus(help);
            }
        }
        
        // ====== EVENT LISTENERS ======
        
        document.addEventListener('DOMContentLoaded', function() {
            // Sidebar toggle
            document.getElementById('sidebar-toggle').addEventListener('click', toggleSidebar);
            
            // Control buttons
            document.getElementById('energy-mode').addEventListener('click', toggleEnergyMode);
            document.getElementById('focus-mode').addEventListener('click', toggleFocusMode);
            document.getElementById('high-contrast').addEventListener('click', toggleHighContrast);
            document.getElementById('resource-monitor').addEventListener('click', toggleResourceMonitor);
            
            // Navigation
            document.querySelectorAll('.nav-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    const pageId = item.getAttribute('data-page');
                    if (pageId) {
                        switchPage(pageId);
                    }
                });
                
                // Keyboard navigation for nav items
                item.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        item.click();
                    }
                });
            });
            
            // Task checkboxes
            document.querySelectorAll('.task-checkbox').forEach((checkbox, index) => {
                checkbox.addEventListener('click', () => {
                    toggleTask(index + 1);
                    
                    const isCompleted = checkbox.classList.contains('completed');
                    checkbox.classList.toggle('completed');
                    checkbox.setAttribute('aria-checked', (!isCompleted).toString());
                    
                    const checkIcon = checkbox.querySelector('i');
                    checkIcon.style.display = isCompleted ? 'none' : 'block';
                });
                
                // Keyboard support for checkboxes
                checkbox.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        checkbox.click();
                    }
                });
            });
            
            // Global keyboard shortcuts
            document.addEventListener('keydown', handleGlobalKeydown);
            
            // Search functionality
            document.getElementById('search-input').addEventListener('input', (e) => {
                const query = e.target.value.toLowerCase();
                // In a real app, this would filter tasks/projects
                if (query.length > 2) {
                    announceToScreenReader(`Searching for: ${query}`);
                }
            });
            
            // Responsive sidebar handling
            function handleResize() {
                const sidebar = document.getElementById('sidebar');
                if (window.innerWidth <= 1024) {
                    sidebar.classList.remove('collapsed');
                    sidebar.classList.remove('open');
                } else {
                    sidebar.classList.remove('open');
                    if (appState.sidebarCollapsed) {
                        sidebar.classList.add('collapsed');
                    }
                }
            }
            
            window.addEventListener('resize', handleResize);
            handleResize(); // Initial call
            
            // Initialize accessibility features based on user preferences
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                document.body.classList.add('energy-saving');
                announceToScreenReader('Reduced motion detected - animations minimized');
            }
            
            if (window.matchMedia('(prefers-contrast: high)').matches) {
                toggleHighContrast();
            }
            
            // Initialize notification system
            setTimeout(() => {
                announceToScreenReader('BusyBee dashboard loaded successfully');
            }, 1000);
            
            // Demo: Add some sample notifications
            appState.notifications = [
                { id: 1, title: 'New task assigned', read: false },
                { id: 2, title: 'Project deadline approaching', read: false },
                { id: 3, title: 'Team meeting in 30 minutes', read: false }
            ];
        });
        
        // ====== UTILITY FUNCTIONS ======
        
        // Simulate data cleanup for sustainability
        function performDataCleanup() {
            // This would clean up old/unused data in a real application
            const oldDataCount = Math.floor(Math.random() * 50) + 10;
            announceToScreenReader(`Cleaned up ${oldDataCount} old data entries`);
            
            // Update storage usage
            appState.resourceUsage.storage = Math.max(10, appState.resourceUsage.storage - 5);
            if (appState.resourceMonitor) {
                updateResourceUsage();
            }
        }
        
        // Batch notifications to reduce interruptions
        let notificationQueue = [];
        let notificationTimeout;
        
        function addNotification(notification) {
            notificationQueue.push(notification);
            
            if (notificationTimeout) {
                clearTimeout(notificationTimeout);
            }
            
            notificationTimeout = setTimeout(() => {
                if (notificationQueue.length > 0) {
                    announceToScreenReader(`${notificationQueue.length} new notifications received`);
                    
                    // Update notification badge
                    const badge = document.querySelector('.notification-badge');
                    const currentCount = parseInt(badge.textContent) || 0;
                    const newCount = currentCount + notificationQueue.length;
                    badge.textContent = newCount;
                    badge.setAttribute('aria-label', `${newCount} unread notifications`);
                    
                    notificationQueue = [];
                }
            }, 5000); // Batch notifications every 5 seconds
        }
        
        // Periodic cleanup (demo)
        setInterval(performDataCleanup, 30000); // Every 30 seconds for demo
        
        // ====== ADVANCED ACCESSIBILITY FEATURES ======
        
        // Screen reader optimized announcements
        function announcePageChange(pageName) {
            const pageDescriptions = {
                'dashboard': 'Mission Control Dashboard with productivity metrics and recent tasks',
                'projects': 'Stellar Projects management interface',
                'analytics': 'Cosmic Analytics with detailed productivity insights',
                'tasks': 'Task management and tracking system',
                'calendar': 'Calendar integration and scheduling',
                'team': 'Team collaboration and communication hub',
                'time-tracking': 'Time logging and productivity tracking',
                'reports': 'Detailed reports and analytics',
                'settings': 'System configuration and preferences',
                'accessibility': 'Accessibility settings and customization'
            };
            
            const description = pageDescriptions[pageName] || `${pageName} page`;
            announceToScreenReader(`Navigated to ${description}`);
        }
        
        // Enhanced keyboard navigation
        function initializeKeyboardNavigation() {
            let currentFocusIndex = 0;
            const focusableElements = [];
            
            function updateFocusableElements() {
                const selectors = [
                    'button:not([disabled]):not([aria-hidden="true"])',
                    '[href]:not([disabled]):not([aria-hidden="true"])',
                    'input:not([disabled]):not([type="hidden"]):not([aria-hidden="true"])',
                    'select:not([disabled]):not([aria-hidden="true"])',
                    'textarea:not([disabled]):not([aria-hidden="true"])',
                    '[tabindex]:not([tabindex="-1"]):not([disabled]):not([aria-hidden="true"])'
                ].join(', ');
                
                focusableElements.length = 0;
                document.querySelectorAll(selectors).forEach(el => {
                    if (el.offsetParent !== null) { // Element is visible
                        focusableElements.push(el);
                    }
                });
            }
            
            // Update focusable elements when page content changes
            const observer = new MutationObserver(updateFocusableElements);
            observer.observe(document.body, { childList: true, subtree: true });
            updateFocusableElements();
        }
        
        // Color blind accessibility
        function initializeColorBlindSupport() {
            const colorBlindStyles = {
                protanopia: {
                    '--cosmic-cyan': '#00D4FF',
                    '--plasma-pink': '#FFB347',
                    '--success-color': '#4169E1',
                    '--warning-color': '#FF8C00',
                    '--error-color': '#DC143C'
                },
                deuteranopia: {
                    '--cosmic-cyan': '#87CEEB',
                    '--plasma-pink': '#DDA0DD',
                    '--success-color': '#4682B4',
                    '--warning-color': '#DAA520',
                    '--error-color': '#B22222'
                },
                tritanopia: {
                    '--cosmic-cyan': '#FF6347',
                    '--plasma-pink': '#98FB98',
                    '--success-color': '#32CD32',
                    '--warning-color': '#FF4500',
                    '--error-color': '#FF1493'
                }
            };
            
            window.applyColorBlindTheme = function(type) {
                const root = document.documentElement;
                const colors = colorBlindStyles[type];
                
                if (colors) {
                    Object.entries(colors).forEach(([property, value]) => {
                        root.style.setProperty(property, value);
                    });
                    announceToScreenReader(`Applied ${type} color accessibility theme`);
                }
            };
        }
        
        // Text size adjustment
        function initializeTextSizeControls() {
            let currentTextSize = 100;
            
            window.adjustTextSize = function(direction) {
                if (direction === 'increase' && currentTextSize < 200) {
                    currentTextSize += 25;
                } else if (direction === 'decrease' && currentTextSize > 75) {
                    currentTextSize -= 25;
                }
                
                document.documentElement.style.fontSize = currentTextSize + '%';
                announceToScreenReader(`Text size set to ${currentTextSize}%`);
            };
        }
        
        // ====== ENHANCED SUSTAINABILITY FEATURES ======
        
        // Advanced power monitoring
        function initializePowerMonitoring() {
            if ('getBattery' in navigator) {
                navigator.getBattery().then(function(battery) {
                    function updateBatteryInfo() {
                        const level = Math.round(battery.level * 100);
                        const charging = battery.charging;
                        
                        // Auto-enable energy saving when battery is low
                        if (level < 20 && !charging && !appState.energyMode) {
                            toggleEnergyMode();
                            announceToScreenReader('Auto-enabled energy saving mode due to low battery');
                        }
                        
                        // Update resource monitor if active
                        if (appState.resourceMonitor) {
                            const batteryInfo = document.getElementById('battery-info');
                            if (batteryInfo) {
                                batteryInfo.textContent = `Battery: ${level}% ${charging ? '(Charging)' : ''}`;
                            }
                        }
                    }
                    
                    battery.addEventListener('chargingchange', updateBatteryInfo);
                    battery.addEventListener('levelchange', updateBatteryInfo);
                    updateBatteryInfo();
                });
            }
        }
        
        // Network-aware loading
        function initializeNetworkAwareness() {
            if ('connection' in navigator) {
                const connection = navigator.connection;
                
                function handleConnectionChange() {
                    const effectiveType = connection.effectiveType;
                    const saveData = connection.saveData;
                    
                    if (effectiveType === 'slow-2g' || effectiveType === '2g' || saveData) {
                        if (!appState.energyMode) {
                            toggleEnergyMode();
                            announceToScreenReader('Auto-enabled energy saving mode due to slow connection');
                        }
                    }
                }
                
                connection.addEventListener('change', handleConnectionChange);
                handleConnectionChange();
            }
        }
        
        // Performance observer for monitoring
        function initializePerformanceMonitoring() {
            if ('PerformanceObserver' in window) {
                const observer = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        if (entry.entryType === 'navigation') {
                            const loadTime = entry.loadEventEnd - entry.loadEventStart;
                            if (loadTime > 3000) { // If page load takes more than 3 seconds
                                announceToScreenReader('Page loaded. Consider enabling energy saving mode for better performance.');
                            }
                        }
                    });
                });
                
                observer.observe({ entryTypes: ['navigation', 'paint'] });
            }
        }
        
        // ====== TEAM COLLABORATION FEATURES ======
        
        // Simulated real-time updates
        function initializeRealTimeFeatures() {
            // Simulate team activity updates
            setInterval(() => {
                if (!appState.focusMode) {
                    const activities = [
                        'Sarah completed "Database optimization" task',
                        'Mike started working on "API documentation"',
                        'Lisa added a comment to "UI redesign" project',
                        'Team meeting scheduled for tomorrow at 10 AM'
                    ];
                    
                    const activity = activities[Math.floor(Math.random() * activities.length)];
                    addNotification({ id: Date.now(), title: activity, read: false });
                }
            }, 45000); // Every 45 seconds
        }
        
        // ====== CALENDAR INTEGRATION SIMULATION ======
        
        function initializeCalendarFeatures() {
            const upcomingEvents = [
                { time: '10:00 AM', title: 'Daily Standup', type: 'meeting' },
                { time: '2:00 PM', title: 'Design Review', type: 'review' },
                { time: '4:30 PM', title: 'Client Call', type: 'call' }
            ];
            
            // Simulate upcoming event notifications
            setTimeout(() => {
                if (!appState.focusMode) {
                    addNotification({
                        id: Date.now(),
                        title: 'Daily Standup starting in 15 minutes',
                        read: false
                    });
                }
            }, 10000);
        }
        
        // ====== TIME TRACKING SIMULATION ======
        
        let timeTrackingActive = false;
        let timeTrackingStart = null;
        let timeTrackingInterval = null;
        
        function startTimeTracking(taskId) {
            if (!timeTrackingActive) {
                timeTrackingActive = true;
                timeTrackingStart = Date.now();
                
                announceToScreenReader('Time tracking started');
                
                timeTrackingInterval = setInterval(() => {
                    const elapsed = Date.now() - timeTrackingStart;
                    const minutes = Math.floor(elapsed / 60000);
                    const seconds = Math.floor((elapsed % 60000) / 1000);
                    
                    // Update UI if time tracking panel is visible
                    const timeDisplay = document.getElementById('time-display');
                    if (timeDisplay) {
                        timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                    }
                }, 1000);
            }
        }
        
        function stopTimeTracking() {
            if (timeTrackingActive) {
                timeTrackingActive = false;
                const totalTime = Date.now() - timeTrackingStart;
                const minutes = Math.floor(totalTime / 60000);
                
                clearInterval(timeTrackingInterval);
                announceToScreenReader(`Time tracking stopped. Total time: ${minutes} minutes`);
            }
        }
        
        // ====== INITIALIZATION ======
        
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize all advanced features
            initializeKeyboardNavigation();
            initializeColorBlindSupport();
            initializeTextSizeControls();
            initializePowerMonitoring();
            initializeNetworkAwareness();
            initializePerformanceMonitoring();
            initializeRealTimeFeatures();
            initializeCalendarFeatures();
            
            // Add battery info to resource monitor
            const resourceMonitorPanel = document.getElementById('resource-monitor-panel');
            const batteryDiv = document.createElement('div');
            batteryDiv.id = 'battery-info';
            batteryDiv.style.cssText = 'margin-top: 8px; font-size: 12px; color: var(--cosmic-cyan);';
            batteryDiv.textContent = 'Battery: Detecting...';
            resourceMonitorPanel.appendChild(batteryDiv);
            
            // Enhanced navigation with page descriptions
            document.querySelectorAll('.nav-item').forEach(item => {
                const originalClickHandler = item.onclick;
                item.addEventListener('click', (e) => {
                    const pageId = item.getAttribute('data-page');
                    if (pageId) {
                        announcePageChange(pageId);
                    }
                });
            });
            
            // Add time tracking controls to tasks (demo)
            document.querySelectorAll('.task-item').forEach((taskItem, index) => {
                const trackButton = document.createElement('button');
                trackButton.className = 'control-btn';
                trackButton.style.cssText = 'margin-left: auto; padding: 4px 8px; font-size: 11px;';
                trackButton.innerHTML = '<i class="fas fa-play"></i>';
                trackButton.setAttribute('aria-label', 'Start time tracking for this task');
                
                trackButton.addEventListener('click', () => {
                    if (!timeTrackingActive) {
                        startTimeTracking(index + 1);
                        trackButton.innerHTML = '<i class="fas fa-stop"></i>';
                        trackButton.setAttribute('aria-label', 'Stop time tracking');
                    } else {
                        stopTimeTracking();
                        trackButton.innerHTML = '<i class="fas fa-play"></i>';
                        trackButton.setAttribute('aria-label', 'Start time tracking for this task');
                    }
                });
                
                taskItem.appendChild(trackButton);
            });
            
            // Simulate initial data load with progress indication
            let loadProgress = 0;
            const loadInterval = setInterval(() => {
                loadProgress += 20;
                if (loadProgress >= 100) {
                    clearInterval(loadInterval);
                    announceToScreenReader('Dashboard fully loaded and ready');
                } else {
                    announceToScreenReader(`Loading dashboard: ${loadProgress}% complete`);
                }
            }, 500);
            
            // Demo: Show welcome message after a delay
            setTimeout(() => {
                if (!appState.focusMode) {
                    addNotification({
                        id: Date.now(),
                        title: 'Welcome to BusyBee! Your cosmic productivity companion is ready.',
                        read: false
                    });
                }
            }, 3000);
        });
        
        // ====== ERROR HANDLING & FALLBACKS ======
        
        window.addEventListener('error', function(e) {
            announceToScreenReader('An error occurred. The application remains functional.');
            console.error('BusyBee Error:', e.error);
        });
        
        // Graceful degradation for older browsers
        if (!('IntersectionObserver' in window)) {
            // Fallback for browsers without IntersectionObserver
            console.log('BusyBee: Using fallback for intersection detection');
        }
        
        if (!('ResizeObserver' in window)) {
            // Fallback for browsers without ResizeObserver
            console.log('BusyBee: Using fallback for resize detection');
        }
        
        // Service Worker registration for offline functionality (demo)
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', function() {
                // In a real application, this would register a proper service worker
                console.log('BusyBee: Service worker support detected');
            });
        }

        // Initialize charts when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Hours by Project Chart (Bar Chart)
    const projectHoursCtx = document.getElementById('projectHoursChart').getContext('2d');
    const projectHoursChart = new Chart(projectHoursCtx, {
        type: 'bar',
        data: {
            labels: ['Galactic App', 'Nebula Analytics', 'Orbit API', 'Cosmic Dashboard', 'Stellar Design'],
            datasets: [{
                label: 'Hours Logged',
                data: [185, 142, 98, 124, 87],
                backgroundColor: [
                    'rgba(139, 92, 246, 0.7)',
                    'rgba(72, 187, 120, 0.7)',
                    'rgba(237, 137, 54, 0.7)',
                    'rgba(66, 153, 225, 0.7)',
                    'rgba(245, 101, 101, 0.7)'
                ],
                borderColor: [
                    'rgb(139, 92, 246)',
                    'rgb(72, 187, 120)',
                    'rgb(237, 137, 54)',
                    'rgb(66, 153, 225)',
                    'rgb(245, 101, 101)'
                ],
                borderWidth: 1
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
                    mode: 'index',
                    intersect: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(74, 85, 104, 0.3)'
                    },
                    ticks: {
                        color: '#a0aec0'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#a0aec0'
                    }
                }
            }
        }
    });

    // Workload Distribution Chart (Doughnut Chart)
    const workloadCtx = document.getElementById('workloadChart').getContext('2d');
    const workloadChart = new Chart(workloadCtx, {
        type: 'doughnut',
        data: {
            labels: ['Engineering', 'Design', 'Marketing', 'Operations', 'Product'],
            datasets: [{
                data: [45, 20, 15, 12, 8],
                backgroundColor: [
                    'rgba(139, 92, 246, 0.7)',
                    'rgba(72, 187, 120, 0.7)',
                    'rgba(237, 137, 54, 0.7)',
                    'rgba(66, 153, 225, 0.7)',
                    'rgba(245, 101, 101, 0.7)'
                ],
                borderColor: [
                    'rgb(139, 92, 246)',
                    'rgb(72, 187, 120)',
                    'rgb(237, 137, 54)',
                    'rgb(66, 153, 225)',
                    'rgb(245, 101, 101)'
                ],
                borderWidth: 1,
                hoverOffset: 12
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        color: '#e2e8f0',
                        padding: 15
                    }
                }
            },
            cutout: '60%'
        }
    });

    // Productivity Trend Chart (Line Chart)
    const productivityCtx = document.getElementById('productivityChart').getContext('2d');
    const productivityChart = new Chart(productivityCtx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
            datasets: [{
                label: 'Productivity Index',
                data: [72, 78, 75, 82, 85, 88],
                fill: true,
                backgroundColor: 'rgba(139, 92, 246, 0.2)',
                borderColor: 'rgb(139, 92, 246)',
                tension: 0.3,
                pointBackgroundColor: 'rgb(139, 92, 246)',
                pointRadius: 4,
                pointHoverRadius: 6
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
                    mode: 'index',
                    intersect: false
                }
            },
            scales: {
                y: {
                    min: 60,
                    max: 100,
                    grid: {
                        color: 'rgba(74, 85, 104, 0.3)'
                    },
                    ticks: {
                        color: '#a0aec0'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#a0aec0'
                    }
                }
            }
        }
    });

    // Team Performance Chart (Radar Chart)
    const performanceCtx = document.getElementById('performanceChart').getContext('2d');
    const performanceChart = new Chart(performanceCtx, {
        type: 'radar',
        data: {
            labels: ['Efficiency', 'Quality', 'Speed', 'Collaboration', 'Innovation'],
            datasets: [
                {
                    label: 'Engineering',
                    data: [85, 90, 75, 80, 70],
                    fill: true,
                    backgroundColor: 'rgba(139, 92, 246, 0.2)',
                    borderColor: 'rgb(139, 92, 246)',
                    pointBackgroundColor: 'rgb(139, 92, 246)',
                    pointRadius: 3
                },
                {
                    label: 'Design',
                    data: [75, 85, 80, 70, 90],
                    fill: true,
                    backgroundColor: 'rgba(72, 187, 120, 0.2)',
                    borderColor: 'rgb(72, 187, 120)',
                    pointBackgroundColor: 'rgb(72, 187, 120)',
                    pointRadius: 3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        color: '#e2e8f0'
                    }
                }
            },
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(74, 85, 104, 0.3)'
                    },
                    grid: {
                        color: 'rgba(74, 85, 104, 0.3)'
                    },
                    pointLabels: {
                        color: '#a0aec0'
                    },
                    ticks: {
                        backdropColor: 'transparent',
                        color: '#a0aec0'
                    }
                }
            }
        }
    });

    // Add interactivity to time range buttons
    document.querySelectorAll('.time-range-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.time-range-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
            
            // In a real app, this would update the charts with new data
            // For this example, we'll just simulate a loading state
            simulateDataRefresh();
        });
    });

    function simulateDataRefresh() {
        // Show loading state on charts
        const canvases = document.querySelectorAll('canvas');
        canvases.forEach(canvas => {
            canvas.style.opacity = '0.5';
        });
        
        // Simulate data loading
        setTimeout(() => {
            canvases.forEach(canvas => {
                canvas.style.opacity = '1';
            });
        }, 800);
    }
});

// Simple JavaScript for the sliders
document.addEventListener('DOMContentLoaded', function() {
    // Font size slider
    const fontSizeSlider = document.getElementById('font-size');
    const fontSizeValue = fontSizeSlider.nextElementSibling;
    
    fontSizeSlider.addEventListener('input', function() {
        fontSizeValue.textContent = this.value + 'px';
    });
    
    // Contrast slider
    const contrastSlider = document.getElementById('contrast');
    const contrastValue = contrastSlider.nextElementSibling;
    const contrastLevels = ['Very Low', 'Low', 'Medium', 'High', 'Very High'];
    
    contrastSlider.addEventListener('input', function() {
        contrastValue.textContent = contrastLevels[this.value - 1];
    });
});