using { sap.fe.cap.travel as my } from '../db/schema';

service TravelService @(path:'/processor', requires: 'authenticated-user') {

@odata.draft.enabled
  entity Travel as projection on my.Travel actions {
    action rejectTravel();
    @Common.SideEffects #boundActionParent        : {TragetProperties: [ 'TravelStatus', 'TravelStatus_code' ], 
                                                    TargetEntities: [ '/TravelService.EntityContainer/Travel' ],}
    @Core.OperationAvailable: { $edmJson: { $Ne:[{ $Path: 'in/TravelStatus_code'}, 'A'] } }
    action acceptTravel();
  };

  // Ensure all masterdata entities are available to clients
  annotate my.MasterData with @cds.autoexpose @readonly;
}

type Percentage : Integer @assert.range: [1,100];
