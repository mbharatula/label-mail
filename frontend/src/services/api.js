const BASE_URL = "/api";

async function request(endpoint, options = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error || `Request failed: ${response.status}`
        );
    }

    return data;
}


// Backend health

export function checkHealth() {
    return request("/health");
}


// Rule management

export function getRules() {
    return request("/rules");
}

export function createRule(rule) {
    return request("/rules", {
        method: "POST",
        body: JSON.stringify(rule)
    });
}

export function updateRule(id, rule) {
    return request(`/rules/${encodeURIComponent(id)}`, {
        method: "PUT",
        body: JSON.stringify(rule)
    });
}

export function deleteRule(id) {
    return request(`/rules/${encodeURIComponent(id)}`, {
        method: "DELETE"
    });
}


// Email processing

export function processEmails(limit = 50) {
    return request("/process", {
        method: "POST",
        body: JSON.stringify({ limit })
    });
}