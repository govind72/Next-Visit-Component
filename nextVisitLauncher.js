import { LightningElement, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import getNextVisit from '@salesforce/apex/InspectionController.getNextVisit';

export default class NextVisitLauncher extends NavigationMixin(LightningElement) {
    visit;

    @wire(getNextVisit)
    wiredVisit({ error, data }) {
        if (data) {
            this.visit = data;
        } else if (error) {
            console.error('Error fetching visit:', error);
        }
    }

    navigateToVisit() {
        if (this.visit && this.visit.Id) {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: this.visit.Id,
                    objectApiName: 'Visit',
                    actionName: 'view'
                }
            });
        }
    }
     get formattedVisitTime() {
        if (this.visit && this.visit.PlannedVisitStartTime) {
            const date = new Date(this.visit.PlannedVisitStartTime);
            // Use browser's built-in formatting for user-friendly output
            return date.toLocaleString(navigator.language, {
                weekday: 'long', // Friday
                year: 'numeric', // 2026
                month: 'long', // January
                day: 'numeric', // 16
                hour: 'numeric', // 6
                minute: 'numeric', // 30
                timeZoneName: 'short' // GMT
            });
        }
        return 'N/A';
    }
}
