// Toast Notification System
class ToastManager {
    constructor() {
        this.container = this.createContainer();
        this.appendContainer();
    }

    createContainer() {
        const container = document.createElement('div');
        container.id = 'toast-container';
        container.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            z-index: 100000;
            display: flex;
            flex-direction: column;
            gap: 10px;
            pointer-events: none;
        `;
        return container;
    }

    appendContainer() {
        // Check if there's an open popover
        const openPopover = document.querySelector('[popover]:popover-open');
        
        if (openPopover) {
            // Append to popover so it's above the backdrop
            openPopover.appendChild(this.container);
            // Adjust positioning for inside popover
            this.container.style.position = 'fixed';
            this.container.style.zIndex = '10';
        } else {
            // Append to body normally
            document.body.appendChild(this.container);
        }
    }

    show(message, type = 'info', duration = 3000) {
        // Re-check and move container if needed
        this.repositionContainer();

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.style.cssText = `
            background: ${this.getColor(type)};
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            font-size: 14px;
            font-weight: 500;
            max-width: 350px;
            pointer-events: auto;
            cursor: pointer;
            animation: slideInRight 0.3s ease-out;
            display: flex;
            align-items: center;
            gap: 12px;
            position: relative;
        `;

        toast.innerHTML = `
            <span style="font-size: 20px;">${this.getIcon(type)}</span>
            <span>${message}</span>
        `;

        this.container.appendChild(toast);

        // Click to dismiss
        toast.addEventListener('click', () => {
            this.dismiss(toast);
        });

        // Auto dismiss
        setTimeout(() => {
            this.dismiss(toast);
        }, duration);
    }

    repositionContainer() {
        const openPopover = document.querySelector('[popover]:popover-open');
        
        // If container is not in the right place, move it
        if (openPopover && !openPopover.contains(this.container)) {
            if (this.container.parentNode) {
                this.container.parentNode.removeChild(this.container);
            }
            openPopover.appendChild(this.container);
            this.container.style.position = 'fixed';
            this.container.style.zIndex = '10';
        } else if (!openPopover && this.container.parentNode !== document.body) {
            if (this.container.parentNode) {
                this.container.parentNode.removeChild(this.container);
            }
            document.body.appendChild(this.container);
            this.container.style.zIndex = '100000';
        }
    }

    dismiss(toast) {
        toast.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }

    getColor(type) {
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#146EB4'
        };
        return colors[type] || colors.info;
    }

    getIcon(type) {
        const icons = {
            success: '✓',
            error: '✕',
            warning: '⚠',
            info: 'ℹ'
        };
        return icons[type] || icons.info;
    }
}

// Global toast instance
window.toast = new ToastManager();

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    .toast:hover {
        transform: scale(1.02);
        transition: transform 0.2s ease;
    }

    /* Make sure toast container is visible in popovers */
    [popover] #toast-container {
        position: fixed !important;
        top: 80px !important;
        right: 20px !important;
        z-index: 9999 !important;
    }

    @media (max-width: 768px) {
        #toast-container {
            top: 10px;
            right: 10px;
            left: 10px;
        }
        
        [popover] #toast-container {
            top: 10px !important;
            right: 10px !important;
            left: 10px !important;
        }
        
        .toast {
            max-width: 100%;
        }
    }
`;
document.head.appendChild(style);