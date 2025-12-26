// Modal Management System

const ModalManager = {
    modals: {},
    
    // Initialize all modals on page
    init() {
        // Find all modal elements
        document.querySelectorAll('.modal').forEach(modal => {
            const modalId = modal.id;
            this.modals[modalId] = modal;
            
            // Add close event to close buttons
            const closeBtn = modal.querySelector('.modal-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => this.close(modalId));
            }
        });
        
        // Close modal when clicking outside
        document.addEventListener('click', (e) => {
            Object.keys(this.modals).forEach(modalId => {
                const modal = this.modals[modalId];
                if (e.target === modal) {
                    this.close(modalId);
                }
            });
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                Object.keys(this.modals).forEach(modalId => {
                    if (this.modals[modalId].style.display === 'block') {
                        this.close(modalId);
                    }
                });
            }
        });
        
        console.log('Modal Manager Initialized');
    },
    
    // Open a modal by ID
    open(modalId) {
        const modal = this.modals[modalId];
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            // Trigger open event
            const event = new CustomEvent('modal:open', { detail: { modalId } });
            document.dispatchEvent(event);
            
            console.log(`Modal ${modalId} opened`);
        }
    },
    
    // Close a modal by ID
    close(modalId) {
        const modal = this.modals[modalId];
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            
            // Trigger close event
            const event = new CustomEvent('modal:close', { detail: { modalId } });
            document.dispatchEvent(event);
            
            console.log(`Modal ${modalId} closed`);
        }
    },
    
    // Create and show a confirmation modal
    confirm(options) {
        return new Promise((resolve) => {
            const modalId = 'confirmationModal';
            let modal = this.modals[modalId];
            
            // Create modal if it doesn't exist
            if (!modal) {
                modal = document.createElement('div');
                modal.id = modalId;
                modal.className = 'modal';
                modal.innerHTML = `
                    <div class="modal-content">
                        <div class="modal-header">
                            <h3>${options.title || 'Confirm Action'}</h3>
                            <button class="modal-close">&times;</button>
                        </div>
                        <div class="modal-body">
                            <div class="confirmation-message">
                                <p>${options.message || 'Are you sure you want to continue?'}</p>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button class="btn btn-outline" id="confirmCancel">Cancel</button>
                            <button class="btn btn-primary" id="confirmOk">OK</button>
                        </div>
                    </div>
                `;
                
                document.body.appendChild(modal);
                this.modals[modalId] = modal;
                this.init(); // Re-initialize to capture new modal
            } else {
                // Update modal content
                modal.querySelector('.modal-header h3').textContent = options.title || 'Confirm Action';
                modal.querySelector('.confirmation-message p').textContent = options.message || 'Are you sure you want to continue?';
            }
            
            // Set up event listeners
            const confirmOk = modal.querySelector('#confirmOk');
            const confirmCancel = modal.querySelector('#confirmCancel');
            
            const handleConfirm = () => {
                this.close(modalId);
                resolve(true);
            };
            
            const handleCancel = () => {
                this.close(modalId);
                resolve(false);
            };
            
            // Remove existing listeners
            confirmOk.replaceWith(confirmOk.cloneNode(true));
            confirmCancel.replaceWith(confirmCancel.cloneNode(true));
            
            // Add new listeners
            modal.querySelector('#confirmOk').addEventListener('click', handleConfirm);
            modal.querySelector('#confirmCancel').addEventListener('click', handleCancel);
            
            // Open the modal
            this.open(modalId);
        });
    },
    
    // Create and show an alert modal
    alert(options) {
        return new Promise((resolve) => {
            const modalId = 'alertModal';
            let modal = this.modals[modalId];
            
            // Create modal if it doesn't exist
            if (!modal) {
                modal = document.createElement('div');
                modal.id = modalId;
                modal.className = 'modal';
                modal.innerHTML = `
                    <div class="modal-content">
                        <div class="modal-header">
                            <h3>${options.title || 'Alert'}</h3>
                            <button class="modal-close">&times;</button>
                        </div>
                        <div class="modal-body">
                            <div class="confirmation-message">
                                <p>${options.message}</p>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button class="btn btn-primary" id="alertOk">OK</button>
                        </div>
                    </div>
                `;
                
                document.body.appendChild(modal);
                this.modals[modalId] = modal;
                this.init(); // Re-initialize to capture new modal
            } else {
                // Update modal content
                modal.querySelector('.modal-header h3').textContent = options.title || 'Alert';
                modal.querySelector('.confirmation-message p').textContent = options.message;
            }
            
            // Set up event listener
            const alertOk = modal.querySelector('#alertOk');
            
            const handleOk = () => {
                this.close(modalId);
                resolve();
            };
            
            // Remove existing listener
            alertOk.replaceWith(alertOk.cloneNode(true));
            
            // Add new listener
            modal.querySelector('#alertOk').addEventListener('click', handleOk);
            
            // Open the modal
            this.open(modalId);
        });
    }
};

// Initialize Modal Manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    ModalManager.init();
    
    // Example: Open emergency modal when emergency button is clicked
    document.querySelectorAll('[data-modal-open]').forEach(button => {
        button.addEventListener('click', () => {
            const modalId = button.getAttribute('data-modal-open');
            ModalManager.open(modalId);
        });
    });
    
    // Example: Close modal when button with data-modal-close is clicked
    document.querySelectorAll('[data-modal-close]').forEach(button => {
        button.addEventListener('click', () => {
            const modalId = button.getAttribute('data-modal-close');
            ModalManager.close(modalId);
        });
    });
});

// Export ModalManager for use in other scripts
window.ModalManager = ModalManager;