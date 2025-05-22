// export class CreateAvailability{
//     userId: number = 0
//     availability: Availability[] = []
// }


export class Availability {
    id: number | undefined;
    day: string = ''             // Jour de disponibilité
    startTime: Date = new Date();         // Heure de début
    endTime: Date = new Date();           // Heure de fin
    availabilityLevel: AvailabilityLevel = AvailabilityLevel.LOW // Enum AvailabilityLevel
    subject: string = ""; //cometnaire
    room: string = ""; // inutile
    roomType: string = "CLASSROOM" // inutile
    user: shortUser | undefined = undefined

}

export enum AvailabilityLevel {
    LOW = "LOW",
    MEDIUM = "MEDIUM",
    HIGH = "HIGH",
}

export class shortUser {
    id: number = 0;
    casId: string = ''
    lastName: string = ''
    firstName: string = ''
    email: string = ''
}