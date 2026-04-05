sap.ui.define(
    [
        'sap/fe/core/PageController',
        'sap/ui/model/json/JSONModel',
        'sap/m/MessageToast'
    ],
    function(PageController, JSONModel, MessageToast) {
        'use strict';

        return PageController.extend('com.surya.travel.suryaflexapp.ext.main.Main', {
            /**
             * Called when a controller is instantiated and its View controls (if available) are already created.
             * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
             * @memberOf com.surya.travel.suryaflexapp.ext.main.Main
             */
            //  onInit: function () {
            //      PageController.prototype.onInit.apply(this, arguments); // needs to be called to properly initialize the page controller
            //  },

            /**
             * Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
             * (NOT before the first rendering! onInit() is used for that one!).
             * @memberOf com.surya.travel.suryaflexapp.ext.main.Main
             */
            //  onBeforeRendering: function() {
            //
            //  },

            /**
             * Called when the View has been rendered (so its HTML is part of the document). Post-rendering manipulations of the HTML could be done here.
             * This hook is the same one that SAPUI5 controls get after being rendered.
             * @memberOf com.surya.travel.suryaflexapp.ext.main.Main
             */
             onAfterRendering: function() {
                	var oView = this.getView();
				    var mFBConditions = new JSONModel({
                        searched: "",
                        inFilterBar: "",
                        expanded: false,
                        filtersTextInfo: oView.byId("FilterBar").getActiveFiltersText()
                    });
				    oView.setModel(mFBConditions, "fbConditions");
             },

            /**
             * Called when the Controller is destroyed. Use this one to free resources and finalize activities.
             * @memberOf com.surya.travel.suryaflexapp.ext.main.Main
             */
             onExit: function() {
            
             },

            handlers: {
                onTravelFilterChanged: function(oEvent){
                    var oSource = oEvent.getSource();
					var mFBConditions = oSource.getModel("fbConditions");
					var oFilterChangedParameters = oEvent.getParameters() || {};
					mFBConditions.setProperty("/inFilterBar", JSON.stringify(oFilterChangedParameters, null, "  "));
					if (Object.keys(oFilterChangedParameters).length > 0) {     //just checking if oEvent.getParameters() is populated or not
						mFBConditions.setProperty("/expanded", true);
					}
					MessageToast.show("FilterBar filters are changed!");
					mFBConditions.setProperty("/filtersTextInfo", oSource.getActiveFiltersText());
                },
                onTilePress: async function(oEvent){
                    MessageToast.show("Hello");
                    var oContext = oEvent.getSource().getBindingContext();

                    // this will fectch the catched data so new data will not be avaialble
                        // let oSource = oEvent.getSource();
                        // let oContext = oSource.getBindingContext();
                        // try {
                        //     let oFullData = await oContext.requestObject();
                        //     console.log(oFullData);
                        // } catch (oError) {
                        // }

                    //oContext.requestObject() is always calling the cached data
                    //hence no new $batch call is being made 
                        // var oContext = oEvent.getSource().getBindingContext();
                        // try {
                        //     // 2. Explicitly request the data. 
                        //     // This triggers a $batch request ONLY for this specific ID if the field is missing.
                        //     var oFullData = await oContext.requestObject();

                        //     // Now you have everything, including fields not in the XML
                        //     console.log("Full Data loaded on demand:", oFullData);
                        //     // console.log("My missing field:", oFullData.YourMissingFieldName);

                        // } catch (oError) {
                        //     console.error("Failed to fetch extra data:", oError);
                        // }

                        // oContext.requestObject().then(function (oFullData) {
                        //     console.log("Data received:", oFullData);
                        // }).catch(function (oError) {
                        //     console.error("Error fetching data:", oError);
                        // });

                    // This will get only one parameter. If we need more parameter we will need Promise.all
                        // oContext.requestProperty("to_Agency_AgencyID").then(function(sAgencyID) {
                        //     console.log("Just the Agency ID:", sAgencyID);
                        // });

                    // Promise.all([
                    //     oContext.requestProperty("BeginDate"),
                    //     oContext.requestProperty("EndDate"),
                    //     oContext.requestProperty("BookingFee")
                    // ]).then(function(aValues) {
                    //     // aValues[0] is AgencyID, aValues[1] is BookingFee, etc.
                    //     console.log("All extra data loaded:", aValues);
                        
                    //     // Now oContext.getObject() will actually have these fields!
                    //     console.log("Full Object now:", oContext.getObject());
                    // });



                    // var oModel = this.getView().getModel();
                    // // Create a new context binding for this specific item only
                    // // Use $select=* to tell the backend "I want everything"
                    // var oHiddenBinding = oModel.bindContext(oContext.getPath(), null, {
                    //     "$select": "*" 
                    // });

                    // oHiddenBinding.requestObject().then(function(/** @type {any} */ oFullData) {
                    //     console.log("The entire database record:", oFullData);
                    // });

                    const [sAgency, sFee] = await Promise.all([
                        oContext.requestProperty("AgencyID"),
                        oContext.requestProperty("BookingFee")
                    ]);

                    // Now you can safely use the variables
                    console.log(sAgency, sFee);


                    
                },
                HowToUsePromise_for_OdataV4_call: async function(oEvent) {
                    var oContext = oEvent.getSource().getBindingContext();
                    var oModel = this.getView().getModel();

                    // --- STEP 1: This will now send its own $batch call ---
                    const aValues = await Promise.all([
                        oContext.requestProperty("BeginDate"),
                        oContext.requestProperty("EndDate"),
                        oContext.requestProperty("BookingFee")
                    ]);
                    console.log("1. First Batch Finished:", aValues);

                    // --- STEP 2: This will now send a SECOND $batch call ---
                    var oHiddenBinding = oModel.bindContext(oContext.getPath(), null, {
                        "$select": "*" 
                    });
                    
                    const oFullData = await oHiddenBinding.requestObject();
                    console.log("2. Second Batch (Full Record) Finished:", oFullData);
                }
            }
        });
    }
);
