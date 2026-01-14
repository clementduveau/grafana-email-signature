document.addEventListener('DOMContentLoaded', () => {
    // Input elements
    const inputs = {
        fullName: document.getElementById('fullName'),
        jobTitle: document.getElementById('jobTitle'),
        email: document.getElementById('email'),
        phone: document.getElementById('phone'),
        linkedin: document.getElementById('linkedin'),
        customLinkOptIn: document.getElementById('customLinkOptIn'),
        customLinkTitle: document.getElementById('customLinkTitle'),
        customLinkUrl: document.getElementById('customLinkUrl'),
        bannerType: document.getElementById('bannerType'),
    };

    // Output elements
    const outputs = {
        name: document.getElementById('sig-name'),
        job: document.getElementById('sig-job'),
        email: document.getElementById('sig-email'),
        phone: document.getElementById('sig-phone'),
        linkedin: document.getElementById('sig-linkedin'),
        customLink: document.getElementById('sig-customLink'),
        avatar: document.getElementById('sig-avatar'),
        banner: null
    };

    // Update function
    function updateSignature() {
        // Text fields
        outputs.name.textContent = inputs.fullName.value || 'John Doe';
        outputs.job.textContent = inputs.jobTitle.value || 'Software Engineer';

        // Email
        const emailVal = inputs.email.value || 'john.doe@company.com';
        outputs.email.textContent = emailVal;
        outputs.email.href = `mailto:${emailVal}`;

        // Phone
        const phoneVal = inputs.phone.value || '+1 234 567 890';
        outputs.phone.textContent = phoneVal;
        outputs.phone.href = `tel:${phoneVal.replace(/\s+/g, '')}`;

        // LinkedIn
        const linkedinVal = inputs.linkedin.value || 'https://linkedin.com';
        outputs.linkedin.href = linkedinVal;

        // Custom Link
        if (inputs.customLinkOptIn.checked) {
            outputs.customLink.textContent = inputs.customLinkTitle.value || 'Custom Link';
            outputs.customLink.href = inputs.customLinkUrl.value || '#';
        } else {
            outputs.customLink.textContent = '';
            outputs.customLink.href = '#';
        }

        // Banner handling
        const bannerContainer = document.getElementById('banner-container');
        const allBanners = bannerContainer.querySelectorAll('.banner-item');
        
        // Hide all banners first
        allBanners.forEach(banner => {
            banner.style.display = 'none';
        });
        
        // Show the selected banner (if not "none")
        if (inputs.bannerType.value !== 'none') {
            const selectedBanner = bannerContainer.querySelector(`[data-banner-type="${inputs.bannerType.value}"]`);
            if (selectedBanner) {
                selectedBanner.style.display = 'block';
            }
        }
    }

    // Add event listeners
    Object.values(inputs).forEach(input => {
        input.addEventListener('input', updateSignature);
    });

    // Copy to Clipboard
    const copyBtn = document.getElementById('copyBtn');
    copyBtn.addEventListener('click', () => {
        const signatureContent = document.getElementById('signature-content');

        // Clone the node to modify URLs without affecting the display
        const clone = signatureContent.cloneNode(true);

        // Convert relative URLs to absolute URLs
        clone.querySelectorAll('img').forEach(img => {
            img.src = img.src; // Browser resolves this to absolute URL
        });
        clone.querySelectorAll('a').forEach(a => {
            a.href = a.href; // Browser resolves this to absolute URL
        });

        // We need to append the clone to the document to select it
        // Wrap in a white container to prevent body background color (light blue) from being copied
        const wrapper = document.createElement('div');
        wrapper.style.position = 'absolute';
        wrapper.style.left = '-9999px';
        wrapper.style.backgroundColor = '#ffffff';
        wrapper.appendChild(clone);
        document.body.appendChild(wrapper);

        const range = document.createRange();
        range.selectNode(clone);

        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);

        try {
            document.execCommand('copy');
            const originalText = copyBtn.textContent;
            copyBtn.textContent = 'Copied!';
            copyBtn.style.backgroundColor = '#16a34a'; // Success green

            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.backgroundColor = '';
            }, 2000);
        } catch (err) {
            console.error('Failed to copy', err);
            alert('Failed to copy signature. Please select and copy manually.');
        }

        // Clean up
        selection.removeAllRanges();
        document.body.removeChild(wrapper);
    });

    // Initial update
    updateSignature();
});
