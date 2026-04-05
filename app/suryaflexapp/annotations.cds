using TravelService as service from '../../srv/travel-service';
annotate service.Travel with @(
    UI.SelectionFields : [
        to_Agency.AgencyID,
        to_Customer.CustomerID,
        TravelStatus.code,
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Value : TravelID,
            @UI.Importance : #High,
        },
        {
            $Type : 'UI.DataField',
            Value : TravelStatus_code,
            Criticality : TravelStatus.criticality,
            Label : 'Travel Status'
        },
        {
            $Type : 'UI.DataField',
            Value : BeginDate,
            Label : 'Begin Date'
        },
        {
            $Type : 'UI.DataField',
            Value : EndDate,
            Label : 'End Date'
        },
        {
            $Type : 'UI.DataField',
            Value : to_Agency_AgencyID,
            Label : 'Agency Id'
        },
        {
            $Type : 'UI.DataField',
            Value : to_Customer_CustomerID,
            Label : 'Customer Id'
        },{
            $Type : 'UI.DataField',
            Value : TotalPrice,
            Label : 'Total Price'
        },{
            $Type : 'UI.DataFieldForAction',
            Label : 'AcceptTravel',
            Action : 'TravelService.acceptTravel',
        },{
            $Type : 'UI.DataFieldForAction',
            Label: 'RejectTravel',
            Action : 'TravelService.rejectTravel',
        }
    ],
    UI.HeaderInfo : {
        TypeName : '{i18n>TravelObjectPageHeader}',
        TypeNamePlural : '{i18n>Typenameplural}',
        Title : {
            $Type : 'UI.DataField',
            Value : TravelID,
        },
        Description : {
            $Type : 'UI.DataField',
            Value : Description,
        },
    },
    UI.Identification : [
        {
            $Type : 'UI.DataFieldForAction',
            Action : 'TravelService.acceptTravel',
            Label : '{i18n>AcceptTravel}',
            Criticality : #Positive,
        },
        {
            $Type : 'UI.DataFieldForAction',
            Action : 'TravelService.rejectTravel',
            Label : '{i18n>RejectTravel}',
            Criticality : #Negative,
        },
    ],
);

