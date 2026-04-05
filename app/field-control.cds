using TravelService from '../srv/travel-service';


annotate TravelService.Travel{
} actions {
    rejectTravel
    @Common.SideEffects : {
                $Type : 'Common.SideEffectsType',
                TragetProperties: [
                    'in/TravelStatus_code'
                ],
                TargetEntities: [
                    '/TravelService.EntityContainer/Travel'
                ],
    }
    @Core.OperationAvailable: { $edmJson: { $Ne:[{ $Path: 'in/TravelStatus_code'}, 'X'] } }
}




// } actions {
//     rejectTravel @{
//         Core.OperationAvailable: { $edmJson: { $Ne:[{ $Path: 'in/TravelStatus_code'}, 'X'] } },
//         Common: {
//             SideEffects: {
//                 $Type : 'Common.SideEffectsType',
//                 TragetProperties: [
//                     'in/TravelStatus_code'
//                 ],
//                 TargetEntities: [
//                     '/TravelService.EntityContainer/Travel'
//                 ],
//             }
//         }
//     };
// }