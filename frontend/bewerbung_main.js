document.addEventListener('DOMContentLoaded', () => {

    // --- 1. E-Mail Kopieren ---
    const copyBtn = document.getElementById('copy-email-btn');
    const copyMessage = document.getElementById('copy-message');
    const myEmail = "andre.waltnitzki@outlook.de";

    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(myEmail).then(() => {
                    showSuccess();
                }).catch(() => {
                    fallbackCopy(myEmail);
                });
            } else {
                fallbackCopy(myEmail);
            }
        });
    }

    function showSuccess() {
        if (copyMessage) {
            copyMessage.textContent = "✓ E-Mail-Adresse in die Zwischenablage kopiert!";
            setTimeout(() => { copyMessage.textContent = ""; }, 3000);
        }
    }

    function fallbackCopy(text) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showSuccess();
        } catch (err) {
            if (copyMessage) copyMessage.textContent = "Fehler beim Kopieren.";
        }
        document.body.removeChild(textArea);
    }

    // --- 2. Cursor Glow Effect ---
    const glow = document.querySelector('.cursor-glow');
    if (glow) {
        window.addEventListener('mousemove', (e) => {
            glow.style.left = `${e.clientX}px`;
            glow.style.top = `${e.clientY}px`;
        });
    }

    // --- 3. Projekte laden ---
    loadProjects();

    // --- 4. Formular Absenden ---
    document.getElementById('contact-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const statusDiv = document.getElementById('form-status');

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        try {
            const response = await fetch('/api/contact/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                statusDiv.style.color = '#4ade80';
                statusDiv.textContent = 'Vielen Dank! Ihre Nachricht wurde erfolgreich gespeichert.';
                document.getElementById('contact-form').reset();
            } else {
                throw new Error('Fehler beim Senden');
            }
        } catch (err) {
            statusDiv.style.color = '#f87171';
            statusDiv.textContent = 'Hoppla, da gab es ein Problem. Bitte versuchen Sie es später noch einmal.';
        }
    });
});

async function loadProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;
    try {
        const response = await fetch('/api/projects/');
        if (!response.ok) throw new Error('API nicht erreichbar');
        const projects = await response.json();
        container.replaceChildren();
        if (!projects.length) {
            container.textContent = 'Noch keine Projekte hinterlegt.';
            return;
        }
        function element(tag, className, value) {
            const node = document.createElement(tag);
            if (className) node.className = className;
            if (value !== undefined) node.textContent = value;
            return node;
        }
        projects.forEach(project => {
            const card = element('article', 'project-card');
            const imageBox = element('div', 'project-image');
            const showLabel = () => {
                imageBox.classList.add('project-placeholder');
                const label = project.tag?.startsWith('C#') ? 'C#' : project.tech_stack?.includes('Python') ? 'Py' : '</>';
                imageBox.replaceChildren(element('span', '', label));
            };
            showLabel();
            if (project.image_url) {
                try {
                    const url = new URL(project.image_url, window.location.origin);
                    if (url.origin === window.location.origin && url.pathname.startsWith('/static/assets/')) {
                        const img = element('img');
                        img.alt = project.title;
                        img.addEventListener('error', showLabel);
                        imageBox.classList.remove('project-placeholder');
                        imageBox.replaceChildren(img);
                        img.src = url.href;
                    }
                } catch (_) { /* keep technology label */ }
            }
            const content = element('div', 'project-content');
            const badges = element('div', 'project-tech');
            (project.tech_stack || '').split(',').map(t => t.trim()).filter(Boolean).forEach(t => badges.append(element('span', '', t)));
            content.append(element('span', 'project-tag', project.tag), element('h3', '', project.title), element('p', '', project.description), badges);
            card.append(imageBox, content);
            container.append(card);
        });
    } catch (error) {
        container.textContent = 'Projekte konnten nicht geladen werden.';
        console.error('Fehler beim Laden der Projekte:', error);
    }
}
