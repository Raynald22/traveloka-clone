export async function initMsw() {
    if (typeof window === "undefined") return;
    if (process.env.NODE_ENV !== "development") return;

    const { worker } = await import("./browser");
    await worker.start({
        onUnhandledRequest: "warn",
    });
}