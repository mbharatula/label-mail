const API_URL = "http://localhost:3000";
let editingRuleId = null;

// --------------------------------------------------
// Elements
// --------------------------------------------------

const emailLimit =
    document.getElementById("emailLimit");

const processButton =
    document.getElementById("processButton");

const total =
    document.getElementById("total");

const processed =
    document.getElementById("processed");

const matched =
    document.getElementById("matched");

const failed =
    document.getElementById("failed");


const rulesList =
    document.getElementById("rulesList");

const showRuleFormButton =
    document.getElementById(
        "showRuleFormButton"
    );

const ruleForm =
    document.getElementById("ruleForm");

const addRuleButton =
    document.getElementById("addRuleButton");

const cancelRuleButton =
    document.getElementById(
        "cancelRuleButton"
    );

const addConditionButton =
    document.getElementById(
        "addConditionButton"
    );

const conditionsContainer =
    document.getElementById(
        "conditionsContainer"
    );

const ruleName =
    document.getElementById("ruleName");

const ruleCategory =
    document.getElementById(
        "ruleCategory"
    );

const ruleLogic =
    document.getElementById("ruleLogic");


// --------------------------------------------------
// Process emails
// --------------------------------------------------

processButton.addEventListener(
    "click",
    async () => {

        const limit =
            Number(emailLimit.value);

        if (!Number.isInteger(limit) || limit <= 0) {

            alert(
                "Enter a valid number of emails."
            );

            return;
        }

        processButton.disabled = true;
        processButton.textContent =
            "Processing...";

        try {

            const response =
                await fetch(
                    `${API_URL}/api/process`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({
                            limit
                        })
                    }
                );

            const result =
                await response.json();

            if (!response.ok) {

                throw new Error(
                    result.error ||
                    "Processing failed"
                );
            }

            total.textContent =
                result.total;

            processed.textContent =
                result.processed;

            matched.textContent =
                result.matched;

            failed.textContent =
                result.failed;

        } catch (error) {

            console.error(error);

            alert(error.message);

        } finally {

            processButton.disabled = false;

            processButton.textContent =
                "Process Emails";
        }
    }
);


// --------------------------------------------------
// Load rules
// --------------------------------------------------

async function loadRules() {

    try {

        const response =
            await fetch(
                `${API_URL}/api/rules`
            );

        const rules =
            await response.json();

        if (!response.ok) {

            throw new Error(
                rules.error ||
                "Failed to load rules"
            );
        }

        renderRules(rules);

    } catch (error) {

        console.error(error);

        rulesList.textContent =
            "Failed to load rules.";
    }
}


// --------------------------------------------------
// Render rules
// --------------------------------------------------

function renderRules(rules) {

    rulesList.innerHTML = "";

    if (rules.length === 0) {

        rulesList.textContent = "No rules yet.";

        return;
    }

    for (const rule of rules) {

        const ruleElement =
            document.createElement("div");

        ruleElement.className = "rule";


        // Rule information

        const info =
            document.createElement("div");

        info.className = "rule-info";


        const name =
            document.createElement("div");

        name.className = "rule-name";

        name.textContent =
            `${rule.name} → ${rule.category}`;


        const details =
            document.createElement("div");

        details.className = "rule-details";

        const conditions = rule.conditions ?? [];

        details.textContent =
            conditions
                .map(condition =>
                    `${condition.field} ${condition.operator} "${condition.value}"`
                )
                .join(` ${rule.logic ?? "AND"} `);


        info.appendChild(name);

        info.appendChild(details);


        // Action buttons

        const actions =
            document.createElement("div");

        actions.className = "rule-actions";


        // Edit button

        const editButton =
            document.createElement("button");

        editButton.textContent = "Edit";

        editButton.className = "edit-button";

        editButton.addEventListener(
            "click",
            () => {

                editRule(rule);
            }
        );


        // Delete button

        const deleteButton =
            document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-button";

        deleteButton.addEventListener(
            "click",
            async () => {

                if (!confirm(`Delete rule "${rule.name}"?`)) {
                    return;
                }

                deleteButton.disabled = true;

                try {

                    await deleteRule(rule.id);

                    if (editingRuleId === rule.id) {
                        hideRuleForm();
                    }

                } finally {

                    deleteButton.disabled = false;
                }
            }
        );


        actions.appendChild(editButton);

        actions.appendChild(deleteButton);


        ruleElement.appendChild(info);

        ruleElement.appendChild(actions);


        rulesList.appendChild(ruleElement);
    }
}
// --------------------------------------------------
// Edit rule
// --------------------------------------------------

function editRule(rule) {

    editingRuleId = rule.id;

    ruleName.value = rule.name;

    ruleCategory.value = rule.category;

    ruleLogic.value = rule.logic ?? "AND";


    conditionsContainer.innerHTML = "";


    for (const condition of rule.conditions) {

        conditionsContainer.appendChild(
            createConditionRow(condition)
        );
    }


    ruleForm.classList.remove("hidden");

    showRuleFormButton.style.display = "none";

    addRuleButton.textContent = "Update Rule";

    ruleForm.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}
// --------------------------------------------------
// Delete rule
// --------------------------------------------------

async function deleteRule(id) {

    try {

        const response =
            await fetch(
                `${API_URL}/api/rules/${id}`,
                {
                    method: "DELETE"
                }
            );

        const result =
            await response.json();

        if (!response.ok) {

            throw new Error(
                result.error ||
                "Failed to delete rule"
            );
        }

        await loadRules();

    } catch (error) {

        console.error(error);

        alert(error.message);
    }
}


// --------------------------------------------------
// Create condition row
// --------------------------------------------------

function createConditionRow(condition = null) {

    const row =
        document.createElement("div");

    row.className =
        "condition-row";


    // Field

    const field =
        document.createElement("select");

    field.className =
        "condition-field";

    field.innerHTML = `
        <option value="sender">
            Sender
        </option>

        <option value="subject">
            Subject
        </option>

        <option value="has_attachment">
            Has Attachment
        </option>
    `;


    // Operator

    const operator =
        document.createElement("select");

    operator.className =
        "condition-operator";

    operator.innerHTML = `
        <option value="contains">
            Contains
        </option>

        <option value="equals">
            Equals
        </option>

        <option value="starts_with">
            Starts With
        </option>

        <option value="ends_with">
            Ends With
        </option>

        <option value="regex">
            Regex
        </option>
    `;


    // Value

    const value =
        document.createElement("input");

    value.type = "text";

    value.className =
        "condition-value";

    value.placeholder =
        "Value";


    // Remove button

    const removeButton =
        document.createElement("button");

    removeButton.type =
        "button";

    removeButton.textContent =
        "Remove";

    removeButton.className =
        "secondary";


    removeButton.addEventListener(
        "click",
        () => {

            row.remove();

        }
    );


    row.appendChild(field);

    row.appendChild(operator);

    row.appendChild(value);

    row.appendChild(removeButton);
    if (condition) {

        field.value = condition.field;

        operator.value = condition.operator;

        value.value = condition.value;
    }

    return row;
}


// --------------------------------------------------
// Add condition
// --------------------------------------------------

addConditionButton.addEventListener(
    "click",
    () => {

        const row =
            createConditionRow();

        conditionsContainer.appendChild(
            row
        );
    }
);


// --------------------------------------------------
// Show rule form
// --------------------------------------------------

showRuleFormButton.addEventListener(
    "click",
    () => {

        ruleForm.classList.remove(
            "hidden"
        );

        showRuleFormButton.style.display =
            "none";


        // Start with one condition

        conditionsContainer.innerHTML = "";

        conditionsContainer.appendChild(
            createConditionRow()
        );
    }
);


// --------------------------------------------------
// Cancel rule form
// --------------------------------------------------

cancelRuleButton.addEventListener(
    "click",
    () => {

        hideRuleForm();
    }
);


// --------------------------------------------------
// Hide rule form
// --------------------------------------------------

function hideRuleForm() {

    editingRuleId = null;

    ruleForm.classList.add("hidden");

    showRuleFormButton.style.display =
        "inline-block";

    addRuleButton.textContent = "Save Rule";

    ruleName.value = "";

    ruleCategory.value = "";

    ruleLogic.value = "AND";

    conditionsContainer.innerHTML = "";
}


// --------------------------------------------------
// Add rule
// --------------------------------------------------

addRuleButton.addEventListener(
    "click",
    async () => {

        const name =
            ruleName.value.trim();

        const category =
            ruleCategory.value.trim();

        const logic =
            ruleLogic.value;


        if (!name || !category) {

            alert(
                "Enter a rule name and category."
            );

            return;
        }


        // Get all condition rows

        const rows =
            conditionsContainer.querySelectorAll(
                ".condition-row"
            );


        if (rows.length === 0) {

            alert(
                "Add at least one condition."
            );

            return;
        }


        const conditions = [];


        for (const row of rows) {

            const field =
                row.querySelector(
                    ".condition-field"
                ).value;

            const operator =
                row.querySelector(
                    ".condition-operator"
                ).value;

            const value =
                row.querySelector(
                    ".condition-value"
                ).value.trim();


            if (!value) {

                alert(
                    "Every condition needs a value."
                );

                return;
            }


            conditions.push({
                field,
                operator,
                value
            });
        }


        const rule = {

            name,

            category,

            logic,

            conditions

        };


        console.log(
            "Creating rule:",
            rule
        );


        addRuleButton.disabled = true;


        try {

        const url = editingRuleId
            ? `${API_URL}/api/rules/${editingRuleId}`
            : `${API_URL}/api/rules`;

        const method = editingRuleId
            ? "PUT"
            : "POST";


        const response =
            await fetch(
                url,
                {
                    method,

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify(rule)
                }
            );


            const result =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    result.error ||
                    "Failed to add rule"
                );
            }


            hideRuleForm();

            await loadRules();

        } catch (error) {

            console.error(error);

            alert(error.message);

        } finally {

            addRuleButton.disabled = false;
        }
    }
);


// --------------------------------------------------
// Initial load
// --------------------------------------------------

loadRules();