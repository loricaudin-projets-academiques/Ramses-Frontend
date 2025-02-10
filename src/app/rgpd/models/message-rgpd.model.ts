export interface MessageRgpdModel {
    id: number,
    order: number,
    message: string,
    sender: number,
    receiver: number,
    createdAt: Date
}