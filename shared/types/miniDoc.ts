export type MiniDoc = {
    preview: MiniDocObject[];
    extend: MiniDocObject[];
}

export type MiniDocObject = {
    id: string;
    textType: string;
    content: string;
}