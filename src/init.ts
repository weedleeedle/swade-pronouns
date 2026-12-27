Hooks.once("init", () => {
    // Add pronouns field to the character data model!
    let data_model = CONFIG.Actor.dataModels.character;
    data_model.schema.getField("details").extendFields({
        "pronouns": new foundry.data.fields.StringField({
            blank: true,
            hint: "Pronouns",
            label: "Pronouns",
            persisted: true,
            trim: true
        })
    });
});

Hooks.on("renderSwadeActorSheetV2", (app: ApplicationV2, element: HTMLElement, context, options) => {
    let pronounsField = app.options.document.getFieldForProperty("system.details.pronouns");
    let pronounsValue = app.options.document.system.details.pronouns;
    const id = app.options.document.id;
    // The first header we find is the character header
    let header = element.getElementsByClassName("header")[0];
    let pronounFieldContainer = document.createRange().createContextualFragment('<span class="gridcell character-detail pronouns" data-tooltip=Pronouns"><label class="sr-only">Pronouns</label></span>');
    let pronounInputField = pronounsField.toInput({ placeholder: "Pronouns", name: "system.details.pronouns", value: app.options.document.system.details.pronouns });
    pronounFieldContainer.firstChild.appendChild(pronounInputField);
    header.appendChild(pronounFieldContainer);
});




