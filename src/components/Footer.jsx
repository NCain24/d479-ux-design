function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Taniti Tourism Board</p>
      <p className="footer__meta">
        Some activities may be closed on national holidays. Plan accordingly.
      </p>
    </footer>
  );
}

export default Footer;
