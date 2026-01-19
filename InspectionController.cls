public with sharing class InspectionController {
    @AuraEnabled(cacheable=true)
    public static Visit getNextVisit() {

        // Fetch the next 'Planned' visit for the current user
        List<Visit> visits = [
            SELECT Id, Name, PlannedVisitStartTime, Address.Parent.Name, Status,Account.Name
            FROM Visit 
            WHERE VisitorId = :UserInfo.getUserId() 
            AND Status = 'Planned' 
            AND PlannedVisitStartTime >= TODAY 
            ORDER BY PlannedVisitStartTime ASC 
            LIMIT 1
        ];
        
        return visits.isEmpty() ? null : visits[0];
    }
}
