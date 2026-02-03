const outputArea = document.getElementById('output-area');
const queryInput = document.getElementById('query-input');
const genBtn = document.getElementById('gen-btn');
const modelSelect = document.getElementById('model-select');

// Load models
fetch('/api/models')
    .then(res => res.json())
    .then(data => {
        modelSelect.innerHTML = '';
        if (data.models && data.models.length) {
            data.models.forEach(m => {
                const opt = document.createElement('option');
                opt.value = m.name;
                opt.textContent = m.name;
                modelSelect.appendChild(opt);
            });
            // Try to select gemma3:12b or similar
            const pref = data.models.find(m => m.name.includes('gemma3:12b')) || data.models[0];
            modelSelect.value = pref.name;
        } else {
            const opt = document.createElement('option');
            opt.textContent = "No Models Found";
            modelSelect.appendChild(opt);
        }
    })
    .catch(err => console.error(err));

// Handle Submit
async function handleSubmit() {
    const query = queryInput.value.trim();
    if (!query) return;

    // UI Updates
    queryInput.disabled = true;
    genBtn.disabled = true;
    genBtn.textContent = "PROCESSING...";

    // Add user query to log
    appendLog(`> ${query}`);

    try {
        const res = await fetch('/api/visualize', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                query,
                model: modelSelect.value
            })
        });

        const data = await res.json();

        if (data.status === 'success') {
            appendAscii(data.ascii, data.classification);
        } else if (data.status === 'rejected') {
            appendError(`REJECTED: ${data.message}`);
        } else {
            appendError(`ERROR: ${data.message || 'Unknown error'}`);
        }
    } catch (e) {
        appendError(`NETWORK ERROR: ${e.message}`);
    } finally {
        queryInput.value = '';
        queryInput.disabled = false;
        queryInput.focus();
        genBtn.disabled = false;
        genBtn.textContent = "EXECUTE";
    }
}

function appendLog(text) {
    const div = document.createElement('div');
    div.className = 'meta-info';
    div.textContent = text;
    outputArea.appendChild(div);
    scrollToBottom();
}

function appendError(text) {
    const div = document.createElement('div');
    div.className = 'error-msg';
    div.textContent = text;
    outputArea.appendChild(div);
    scrollToBottom();
}

function appendAscii(ascii, meta) {
    const wrapper = document.createElement('div');
    wrapper.className = 'ascii-block';

    // Header
    const header = document.createElement('div');
    header.className = 'meta-info';
    header.textContent = `[${meta.CATEGORY.toUpperCase()}] :: ${meta.DIAGRAM_TYPE.toUpperCase()}`;

    // Art
    const art = document.createElement('div');
    art.className = 'ascii-art';
    art.textContent = ascii;

    wrapper.appendChild(header);
    wrapper.appendChild(art);
    outputArea.appendChild(wrapper);
    scrollToBottom();
}

function scrollToBottom() {
    outputArea.parentElement.scrollTop = outputArea.parentElement.scrollHeight;
}

genBtn.addEventListener('click', handleSubmit);
queryInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSubmit();
});
