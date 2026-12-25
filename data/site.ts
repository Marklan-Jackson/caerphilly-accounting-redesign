/**
 * Link to an online booking page (for example a Zoom Scheduler page).
 * Leave empty to hide every "Meeting" and "Book a call" button.
 */
export const BOOKING_URL = "";

/** Where the forms post to. Uses the base path so it works under /dev too. */
export const FORM_ENDPOINT = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/send-message.php`;

/** The address the live site is served from, without a trailing slash. */
export const SITE_URL = "https://caerphillyaccounting.co.uk";
