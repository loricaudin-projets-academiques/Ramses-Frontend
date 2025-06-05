export interface MessageRgpdModel {
    id: number,
    order: number,
    message: string,
    sender: string,
    receiver: number,
    createdAt: Date,
    sendByWho: string
}