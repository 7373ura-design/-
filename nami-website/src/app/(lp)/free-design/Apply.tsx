/*
 * The "Apply" link to the Google Form. `data-form-link` lets /js/nami.js write the
 * visitor's source (sticker, poster, post) into the form's "Where did you hear" answer.
 */

/** The application Google Form. Its address is on printed flyers: never change the form itself. */
const form = "https://docs.google.com/forms/d/e/1FAIpQLSfLiB77PlbyEcLeFKjqI4LZnaBKxnl810lzG8sEOXcsO-Q7hw/viewform";
/** "Where did you hear about NAMI?" (its "Other" box takes the source code) */
const sourceEntry = "20157931";
export const applyHref = `${form}?usp=pp_url&entry.${sourceEntry}=__other_option__&entry.${sourceEntry}.other_option_response=website`;

export function Apply({ note = "Takes about 3 minutes", className = "" }: { note?: string; className?: string }) {
  return (
    <a
      href={applyHref}
      data-form-link
      className={`fd-apply flex w-full items-center justify-center gap-4 rounded-full bg-vermilion px-7 py-4 text-center text-paper shadow-[0_12px_28px_-10px_rgba(232,85,59,0.7)] transition hover:bg-[#d64b32] active:scale-[0.98] ${className}`}
    >
      <span>
        <span className="block text-[1.2rem] font-semibold tracking-wide">Apply now, it&rsquo;s free</span>
        <span className="block text-[0.8rem] opacity-90">{note}</span>
      </span>
      <span aria-hidden className="text-[1.4rem]">→</span>
    </a>
  );
}
