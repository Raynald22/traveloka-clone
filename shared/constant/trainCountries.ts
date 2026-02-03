export type TrainCountry = "ID_KAI" | "ID_WHOOSH" | "JP_JR";

export const TRAIN_COUNTRIES: {
    key: TrainCountry;
    label: string;
    countryCode: "ID" | "JP";
}[] = [
        {
            key: "ID_KAI",
            label: "Indonesia (KAI)",
            countryCode: "ID",
        },
        {
            key: "ID_WHOOSH",
            label: "Indonesia (Whoosh)",
            countryCode: "ID",
        },
        {
            key: "JP_JR",
            label: "Japan (JR Pass)",
            countryCode: "JP",
        },
    ];
