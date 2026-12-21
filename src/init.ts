Hooks.once("init", () => {
    // Add pronouns field to the character data model!
    let data_model = CONFIG.Actor.dataModels.character;
    data_model.schema.getField("details").extendFields({
        "pronouns": new foundry.data.fields.StringField()
    });

    console.log(data_model.schema);
});

Hooks.on("preRenderSwadeActorSheetV2", (app: ApplicationV2, context, options) => {
	//Idk how to work with data models here!!
});




