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
        bannerOptIn: document.getElementById('bannerOptIn'),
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
        banner: document.getElementById('sig-banner')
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

        // Banner
        if (inputs.bannerOptIn.checked) {
            outputs.banner.style.display = 'block';
        } else {
            outputs.banner.style.display = 'none';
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

        // Create a range and selection
        const range = document.createRange();
        range.selectNode(signatureContent);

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

        selection.removeAllRanges();
    });

    // Initial update
    updateSignature();
});
