sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/surya/travel/suryaflexapp/test/integration/pages/TravelMain"
], function (JourneyRunner, TravelMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/surya/travel/suryaflexapp') + '/test/flp.html#app-preview',
        pages: {
			onTheTravelMain: TravelMain
        },
        async: true
    });

    return runner;
});

