export default function Footer() {
  const creatorName = 'Zaid Alhassis';
  const phone = '0795703485';
  const whatsappUrl = 'https://wa.me/962795703485';

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <p className="text-center text-xs font-semibold leading-6 text-muted sm:text-sm">
          Developed by {creatorName}
          <span className="mx-2 text-maroon-200">•</span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 hover:text-maroon"
          >
            WhatsApp: {phone}
          </a>
          <span className="mx-2 text-maroon-200">•</span>
          © {creatorName} — جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}
