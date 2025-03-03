import { User } from '../../features/users/models/user';

export interface OffreModel {
    id: number;             
    title: String
    description: String
    company: String
    location: String
    contractType: OfferContractType
    startDate: Date
    duration: number
    status: OfferStatus
    tutor: User
    student: User
    studentId: number
    createdAt: Date
}

enum OfferStatus {
    OPEN,
    CLOSED,
    CANCELED
}

enum OfferContractType {
    INTERNSHIP,
    APPRENTICESHIP
}