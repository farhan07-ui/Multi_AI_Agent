const agents = [
    { key: "research", step: "researcher", card: "card-research" },
    { key: "analysis", step: "analyst", card: "card-analysis" },
    { key: "output", step: "writer", card: "card-output" },
    { key: "final", step: "reviewer", card: "card-final" }
];

function escapeHtml(text) {
    return String(text || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function formatText(text) {
    return escapeHtml(text).replace(/\n/g, "<br>");
}

function setLoading(isLoading) {
    const runBtn = document.getElementById("runBtn");
    const statusBox = document.getElementById("statusBox");
    const pipeline = document.getElementById("pipeline");

    runBtn.disabled = isLoading;
    runBtn.textContent = isLoading ? "Running..." : "Run Agents";

    statusBox.classList.toggle("hidden", !isLoading);
    pipeline.classList.toggle("hidden", !isLoading);
}

function resetPipeline() {
    document.querySelectorAll(".pipeline-step").forEach(step => {
        step.classList.remove("active", "done");
    });
}

function markPipelineStep(stepName, state) {
    const step = document.querySelector(`.pipeline-step[data-step="${stepName}"]`);
    if (!step) return;

    step.classList.remove("active", "done");

    if (state === "active") step.classList.add("active");
    if (state === "done") step.classList.add("done");
}

function showError(message) {
    const errorBox = document.getElementById("errorBox");
    errorBox.innerHTML = `<strong>Error:</strong> ${escapeHtml(message)}`;
    errorBox.classList.remove("hidden");
}

function hideError() {
    document.getElementById("errorBox").classList.add("hidden");
}

function clearResults() {
    hideError();
    resetPipeline();

    document.getElementById("results").classList.add("hidden");
    document.getElementById("statusBox").classList.add("hidden");
    document.getElementById("pipeline").classList.add("hidden");

    ["research", "analysis", "output", "final"].forEach(id => {
        document.getElementById(id).innerHTML = "";
    });

    agents.forEach(agent => {
        document.getElementById(agent.card).classList.remove("visible");
    });

    document.getElementById("query").value = "";
}

async function runAI() {
    const query = document.getElementById("query").value.trim();

    if (!query) {
        showError("Please enter a question first.");
        return;
    }

    hideError();
    clearResults();
    setLoading(true);
    resetPipeline();

    document.getElementById("statusText").textContent = "Running all agents...";

    try {
        const response = await fetch("/run", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ query })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong on the server.");
        }

        document.getElementById("results").classList.remove("hidden");

        for (let i = 0; i < agents.length; i++) {
            const agent = agents[i];

            markPipelineStep(agent.step, "active");
            document.getElementById("statusText").textContent =
                `Running ${agent.step.charAt(0).toUpperCase() + agent.step.slice(1)}...`;

            await new Promise(resolve => setTimeout(resolve, 400));

            const content = data[agent.key] || "No output returned.";
            document.getElementById(agent.key).innerHTML = formatText(content);

            const card = document.getElementById(agent.card);
            card.classList.add("visible");

            markPipelineStep(agent.step, "done");
        }

        document.getElementById("statusText").textContent = "All agents completed.";

    } catch (err) {
        console.error(err);
        showError(err.message || "Failed to run agents.");
    } finally {
        setTimeout(() => {
            setLoading(false);
        }, 600);
    }
}