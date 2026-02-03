/**
 * Get tanggal hari ini di timezone Jakarta (WIB - UTC+7)
 * Diset ke midnight (00:00:00) biar consistent buat date comparison
 *
 * @returns Date object yang represent hari ini di timezone Jakarta
 */
export function getTodayJakarta(): Date {
    const now = new Date();
    const jakartaOffset = 7 * 60; // UTC+7 dalam menit
    const localOffset = now.getTimezoneOffset();
    const jakartaTime = new Date(
        now.getTime() + (jakartaOffset + localOffset) * 60 * 1000
    );
    // Set ke midnight (00:00:00)
    jakartaTime.setHours(0, 0, 0, 0);
    return jakartaTime;
}
