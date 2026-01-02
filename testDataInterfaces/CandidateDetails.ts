export default interface CandidateDetails {
    firstName: string; 
    middleName?: string; 
    lastName: string; 
    vacancy: string; 
    email: string;
    contactNumber: string;
    keywords: string[]; 
    notes: string; 
    dataConsent: boolean;
    date : string
  }
  