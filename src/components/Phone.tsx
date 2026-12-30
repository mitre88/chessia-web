/** A real screenshot of the app inside a plain device frame. */
export function Phone({ shot, alt, className = "" }: { shot: string; alt: string; className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">
        <img src={`/img/screen-${shot}-2.webp`} width={720} height={1565} alt={alt} loading="lazy" decoding="async" />
        <span className="phone-island" aria-hidden="true" />
      </div>
    </div>
  );
}
