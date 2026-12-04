import Image from "next/image";
import Link from "next/link";

function SocialIcon({ name }: { name: "instagram" | "x" | "youtube" }) {
  if (name === "instagram") return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor"/></svg>;
  if (name === "x") return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M5 4l14 16M19 4L5 20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>;
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor"/><path d="M10 9l6 3-6 3V9Z" fill="#2E4E6D"/></svg>;
}

const columns = [
  { title: "Services", links: ["Supervision", "Investigations", "Consultations"] },
  { title: "Support", links: ["Wisdom Academy", "Helping Hands Team"] },
  { title: "Company", links: ["About Us", "The Team", "Blog"] },
];

export function MarketingFooter() {
  return (
    <footer className="marketing-footer">
      {columns.map((column) => <div key={column.title} className="marketing-footer__column"><h2>{column.title}</h2>{column.links.map((label) => <Link key={label} href="#">{label}</Link>)}</div>)}
      <div className="marketing-footer__column marketing-footer__contact">
        <h2>Contact details</h2>
        <a href="mailto:info@nurturehealthandcare.co.uk">info@nurturehealthandcare.co.uk</a>
        <a href="tel:08004647257">Call 24/7 - 0800 4647 257</a>
        <Link href="#privacy" className="marketing-footer__privacy">Privacy Policy</Link>
        <div className="marketing-footer__socials">
          <Link href="#" aria-label="Instagram"><SocialIcon name="instagram" /></Link>
          <Link href="#" aria-label="Twitter"><SocialIcon name="x" /></Link>
          <Link href="#" aria-label="YouTube"><SocialIcon name="youtube" /></Link>
        </div>
      </div>
      <Image className="marketing-footer__badge" src="/branding/cyber-essentials-certified.png" alt="Cyber Essentials Certified" width={150} height={150} />
    </footer>
  );
}
