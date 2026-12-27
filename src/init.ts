Hooks.once("init", () => {
    // Add pronouns field to the character data model!
    let data_model = CONFIG.Actor.dataModels.character;
    data_model.schema.getField("details").extendFields({
        "pronouns": new foundry.data.fields.StringField({
            blank: true,
            hint: game.i18n.localize("SWADEPronouns.Pronouns"),
            label: game.i18n.localize("SWADEPronouns.Pronouns"),
            persisted: true,
            trim: true
        })
    });
    console.log(game.i18n);
    console.log(game.i18n?.localize("SWADEPronouns.Pronouns"));
});

Hooks.on("renderSwadeActorSheetV2", (app: ApplicationV2, element: HTMLElement, context, options) => {
    const pronounsLabel = game.i18n.localize("SWADEPronouns.Pronouns");
    let pronounsField = app.options.document.getFieldForProperty("system.details.pronouns");
    let pronounsValue = app.options.document.system.details.pronouns;
    const id = app.options.document.id;
    // The first header we find is the character header
    let header = element.getElementsByClassName("header")[0];
    let pronounFieldContainer = document.createRange().createContextualFragment(`<span class="gridcell character-detail pronouns" data-tooltip="${pronounsLabel}"><label class="sr-only">${pronounsLabel}</label></span>`);
    let pronounInputField = pronounsField.toInput({ placeholder: pronounsLabel, name: "system.details.pronouns", value: app.options.document.system.details.pronouns });
    pronounFieldContainer.firstChild.appendChild(pronounInputField);
    header.appendChild(pronounFieldContainer);
});




