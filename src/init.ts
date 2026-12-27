Hooks.once("init", () => {
    // Add pronouns field to the character data model!
    let data_model = CONFIG.Actor.dataModels.character;
    data_model.schema.getField("details").extendFields({
        "pronouns": new foundry.data.fields.StringField()
    });

    console.log(data_model.schema);
});

Hooks.on("renderSwadeActorSheetV2", (app: ApplicationV2, element: HTMLElement, context, options) => {
    console.log(app);
    console.log(element);
    let pronounsField = app.options.document.getFieldForProperty("system.details.pronouns");
    // The first header we find is the character header
    let header = element.getElementsByClassName("header")[0];
    let pronounFieldContainer = document.createRange().createContextualFragment('<span class="gridcell character-detail pronouns" data-tooltip=Pronouns"><label class="sr-only">Pronouns</label></span>');
    pronounFieldContainer.firstChild.appendChild(pronounsField.toInput({ placeholder: "Pronouns" }));
    header.appendChild(pronounFieldContainer);
});




