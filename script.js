/* =========================
   FORM DATA
========================= */

let fields = [

    {
        type: "text",
        label: "Full Name",
        placeholder: "Enter your full name",
        required: true
    },

    {
        type: "email",
        label: "Email Address",
        placeholder: "you@example.com",
        required: true
    },

    {
        type: "dropdown",
        label: "How did you hear about us?",
        options: [
            "Google",
            "Social Media",
            "Friend",
            "Other"
        ],
        required: false
    },

    {
        type: "radio",
        label: "How would you rate your experience?",
        options: [
            "Excellent",
            "Good",
            "Average",
            "Poor"
        ],
        required: true
    },

    {
        type: "textarea",
        label: "Additional Comments",
        placeholder: "Tell us more...",
        required: false
    }

];


let selectedField = null;


/* =========================
   ADD FIELD
========================= */

function addField(type) {

    let newField = {

        type: type,

        label: "New Field",

        placeholder: "Enter value",

        required: false,

        options: [
            "Option 1",
            "Option 2",
            "Option 3"
        ]

    };


    if (type === "text") {
        newField.label = "Text Field";
    }

    if (type === "email") {
        newField.label = "Email Address";
    }

    if (type === "number") {
        newField.label = "Number";
    }

    if (type === "dropdown") {
        newField.label = "Select an option";
    }

    if (type === "checkbox") {
        newField.label = "Choose options";
    }

    if (type === "radio") {
        newField.label = "Choose one";
    }

    if (type === "textarea") {
        newField.label = "Message";
    }

    if (type === "date") {
        newField.label = "Select Date";
    }


    fields.push(newField);

    renderForm();
}


/* =========================
   CREATE FIELD HTML
========================= */

function createFieldHTML(field, index) {

    let required = field.required
        ? `<span style="color:red">*</span>`
        : "";


    let html = "";


    if (
        field.type === "dropdown"
    ) {

        html = `
            <select>

                <option>
                    Select an option
                </option>

                ${field.options.map(option => `
                    <option>
                        ${option}
                    </option>
                `).join("")}

            </select>
        `;

    }


    else if (
        field.type === "radio"
    ) {

        html = field.options.map(option => `

            <div style="margin:8px 0">

                <input
                    type="radio"
                    name="radio${index}"
                    style="width:auto;margin-right:7px"
                >

                ${option}

            </div>

        `).join("");

    }


    else if (
        field.type === "checkbox"
    ) {

        html = field.options.map(option => `

            <div style="margin:8px 0">

                <input
                    type="checkbox"
                    style="width:auto;margin-right:7px"
                >

                ${option}

            </div>

        `).join("");

    }


    else if (
        field.type === "textarea"
    ) {

        html = `
            <textarea
                placeholder="${field.placeholder || ""}"
            ></textarea>
        `;

    }


    else {

        html = `
            <input
                type="${field.type}"
                placeholder="${field.placeholder || ""}"
            >
        `;

    }


    return `

        <div
            class="form-field"
            onclick="editField(${index})"
        >

            <label>
                ${field.label}
                ${required}
            </label>

            ${html}

            <button
                class="remove-btn"
                onclick="removeField(event, ${index})"
            >
                ×
            </button>

        </div>

    `;

}


/* =========================
   RENDER FORM
========================= */

function renderForm() {

    const canvas =
        document.getElementById("formCanvas");


    const title =
        document.getElementById("formTitle").value;


    const description =
        document.getElementById("formDescription").value;


    const color =
        document.getElementById("accentColor").value;


    const buttonText =
        document.getElementById("buttonText").value;


    const font =
        document.getElementById("fontSelect").value;


    const alignment =
        document.getElementById("alignment").value;


    canvas.style.fontFamily = font;

    canvas.style.textAlign = alignment;


    let html = `

        <div class="form-header">

            <h2>
                ${title}
            </h2>

            <p>
                ${description}
            </p>

        </div>

    `;


    fields.forEach(
        (field, index) => {

            html += createFieldHTML(
                field,
                index
            );

        }
    );


    html += `

        <button
            class="form-submit"
            style="background:${color}"
        >
            ${buttonText}
        </button>

    `;


    canvas.innerHTML = html;

}


/* =========================
   REMOVE FIELD
========================= */

function removeField(event, index) {

    event.stopPropagation();


    fields.splice(index, 1);


    renderForm();

}


/* =========================
   EDIT FIELD
========================= */

function editField(index) {

    selectedField = index;


    let field = fields[index];


    document.getElementById(
        "editLabel"
    ).value = field.label;


    document.getElementById(
        "editPlaceholder"
    ).value =
        field.placeholder || "";


    document.getElementById(
        "editRequired"
    ).checked =
        field.required;


    document.getElementById(
        "editOptions"
    ).value =
        (field.options || []).join("\n");


    const optionsBox =
        document.getElementById("optionsBox");


    if (
        field.type === "dropdown" ||
        field.type === "radio" ||
        field.type === "checkbox"
    ) {

        optionsBox.style.display = "block";

    }

    else {

        optionsBox.style.display = "none";

    }


    document
        .getElementById("editModal")
        .classList.add("show");

}


/* =========================
   UPDATE FIELD
========================= */

function updateField() {

    if (selectedField === null)
        return;


    let field =
        fields[selectedField];


    field.label =
        document.getElementById(
            "editLabel"
        ).value;


    field.placeholder =
        document.getElementById(
            "editPlaceholder"
        ).value;


    field.required =
        document.getElementById(
            "editRequired"
        ).checked;


    field.options =
        document.getElementById(
            "editOptions"
        ).value
        .split("\n")
        .filter(option => option.trim() !== "");


    closeModal();


    renderForm();

}


/* =========================
   CLOSE MODAL
========================= */

function closeModal() {

    document
        .getElementById("editModal")
        .classList.remove("show");

}


/* =========================
   SAVE FORM
========================= */

function saveForm() {

    let savedForms =
        JSON.parse(
            localStorage.getItem(
                "savedForms"
            )
        ) || [];


    const form = {

        title:
            document.getElementById(
                "formTitle"
            ).value,

        description:
            document.getElementById(
                "formDescription"
            ).value,

        fields:
            fields,

        date:
            new Date().toLocaleString()

    };


    savedForms.push(form);


    localStorage.setItem(
        "savedForms",
        JSON.stringify(savedForms)
    );


    alert(
        "Form saved successfully!"
    );


    loadForms();

}


/* =========================
   SHOW PAGE
========================= */

function showPage(page) {

    document
        .querySelectorAll(".page")
        .forEach(
            p => p.classList.remove("active")
        );


    document
        .querySelectorAll(".nav-btn")
        .forEach(
            b => b.classList.remove("active")
        );


    if (page === "builder") {

        document
            .getElementById(
                "builderPage"
            )
            .classList.add("active");

        document.getElementById(
            "pageTitle"
        ).innerText =
            "Create your form";

        document
            .querySelectorAll(".nav-btn")[0]
            .classList.add("active");

    }


    if (page === "forms") {

        document
            .getElementById(
                "formsPage"
            )
            .classList.add("active");

        document.getElementById(
            "pageTitle"
        ).innerText =
            "My Forms";

        document
            .querySelectorAll(".nav-btn")[1]
            .classList.add("active");

        loadForms();

    }


    if (page === "responses") {

        document
            .getElementById(
                "responsesPage"
            )
            .classList.add("active");

        document.getElementById(
            "pageTitle"
        ).innerText =
            "Responses";

        document
            .querySelectorAll(".nav-btn")[2]
            .classList.add("active");

        loadResponses();

    }

}


/* =========================
   LOAD SAVED FORMS
========================= */

function loadForms() {

    let savedForms =
        JSON.parse(
            localStorage.getItem(
                "savedForms"
            )
        ) || [];


    const list =
        document.getElementById(
            "formsList"
        );


    if (savedForms.length === 0) {

        list.innerHTML = `
            <p style="padding:20px;color:#888">
                No saved forms yet.
            </p>
        `;

        return;

    }


    list.innerHTML =
        savedForms.map(
            (form, index) => `

        <div class="form-row">

            <div>

                <strong>
                    ${form.title}
                </strong>

                <div class="muted">
                    ${form.fields.length}
                    fields ·
                    ${form.date}
                </div>

            </div>


            <div class="row-actions">

                <button
                    onclick="editSavedForm(${index})"
                >
                    Edit
                </button>

                <button
                    onclick="duplicateForm(${index})"
                >
                    Duplicate
                </button>

                <button
                    onclick="deleteForm(${index})"
                >
                    Delete
                </button>

            </div>

        </div>

    `
        ).join("");

}


/* =========================
   EDIT SAVED FORM
========================= */

function editSavedForm(index) {

    let savedForms =
        JSON.parse(
            localStorage.getItem(
                "savedForms"
            )
        ) || [];


    let form =
        savedForms[index];


    document.getElementById(
        "formTitle"
    ).value = form.title;


    document.getElementById(
        "formDescription"
    ).value =
        form.description;


    fields =
        JSON.parse(
            JSON.stringify(
                form.fields
            )
        );


    renderForm();


    showPage("builder");

}


/* =========================
   DUPLICATE FORM
========================= */

function duplicateForm(index) {

    let savedForms =
        JSON.parse(
            localStorage.getItem(
                "savedForms"
            )
        ) || [];


    let copy =
        JSON.parse(
            JSON.stringify(
                savedForms[index]
            )
        );


    copy.title += " Copy";

    copy.date =
        new Date().toLocaleString();


    savedForms.push(copy);


    localStorage.setItem(
        "savedForms",
        JSON.stringify(savedForms)
    );


    loadForms();

}


/* =========================
   DELETE FORM
========================= */

function deleteForm(index) {

    if (
        !confirm(
            "Are you sure you want to delete this form?"
        )
    )
        return;


    let savedForms =
        JSON.parse(
            localStorage.getItem(
                "savedForms"
            )
        ) || [];


    savedForms.splice(index, 1);


    localStorage.setItem(
        "savedForms",
        JSON.stringify(savedForms)
    );


    loadForms();

}


/* =========================
   NEW FORM
========================= */

function newForm() {

    fields = [];


    document.getElementById(
        "formTitle"
    ).value =
        "New Form";


    document.getElementById(
        "formDescription"
    ).value =
        "Add your form description.";


    renderForm();


    showPage("builder");

}


/* =========================
   PREVIEW
========================= */

function openPreview() {

    const title =
        document.getElementById(
            "formTitle"
        ).value;


    document.getElementById(
        "previewTitle"
    ).innerText =
        title;


    const preview =
        document.getElementById(
            "previewForm"
        );


    preview.innerHTML = `

        <div class="form-header">

            <h2>
                ${title}
            </h2>

            <p>
                ${
                    document.getElementById(
                        "formDescription"
                    ).value
                }
            </p>

        </div>


        ${fields.map(
            (field, index) =>
                createFieldHTML(
                    field,
                    index
                )
        ).join("")}


        <button
            class="form-submit"
            style="background:
                ${
                    document.getElementById(
                        "accentColor"
                    ).value
                }"
            onclick="submitResponse()"
        >

            ${
                document.getElementById(
                    "buttonText"
                ).value
            }

        </button>

    `;


    document
        .getElementById(
            "previewModal"
        )
        .classList.add("show");

}


function closePreview() {

    document
        .getElementById(
            "previewModal"
        )
        .classList.remove("show");

}


/* =========================
   SUBMIT RESPONSE
========================= */

function submitResponse() {

    let responses =
        JSON.parse(
            localStorage.getItem(
                "responses"
            )
        ) || [];


    responses.push({

        form:
            document.getElementById(
                "formTitle"
            ).value,

        date:
            new Date().toLocaleString(),

        response:
            "Demo response submitted successfully"

    });


    localStorage.setItem(
        "responses",
        JSON.stringify(
            responses
        )
    );


    alert(
        "Response submitted successfully!"
    );


    closePreview();

}


/* =========================
   LOAD RESPONSES
========================= */

function loadResponses() {

    let responses =
        JSON.parse(
            localStorage.getItem(
                "responses"
            )
        ) || [];


    const list =
        document.getElementById(
            "responsesList"
        );


    if (responses.length === 0) {

        list.innerHTML = `
            <p style="padding:20px;color:#888">
                No responses yet.
            </p>
        `;

        return;

    }


    list.innerHTML =
        responses.map(
            response => `

        <div class="response-card">

            <strong>
                ${response.form}
            </strong>

            <div class="muted">
                ${response.date}
            </div>

            <p style="margin-top:10px">
                ${response.response}
            </p>

        </div>

    `
        ).join("");

}


/* =========================
   DOWNLOAD CSV
========================= */

function downloadCSV() {

    let responses =
        JSON.parse(
            localStorage.getItem(
                "responses"
            )
        ) || [];


    if (responses.length === 0) {

        alert(
            "No responses available."
        );

        return;

    }


    let csv =
        "Form,Date,Response\n";


    responses.forEach(
        response => {

            csv +=
                `"${response.form}",` +
                `"${response.date}",` +
                `"${response.response}"\n`;

        }
    );


    const blob =
        new Blob(
            [csv],
            {
                type: "text/csv"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const a =
        document.createElement("a");


    a.href = url;

    a.download =
        "form-responses.csv";


    a.click();


    URL.revokeObjectURL(url);

}


/* =========================
   DEVICE PREVIEW
========================= */

function setMobile() {

    document
        .getElementById(
            "formCanvas"
        )
        .classList.add("mobile");

}


function setDesktop() {

    document
        .getElementById(
            "formCanvas"
        )
        .classList.remove("mobile");

}


/* =========================
   START APP
========================= */

renderForm();

loadForms();

loadResponses();