const Footer = () => {
  return (
    <footer className="py-8 border-t border-white/10 bg-background/30 backdrop-blur-xl">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <a href="#" className="font-display text-xl italic text-primary">
            Portfolio_Atlas
          </a>
          <p className="text-muted-foreground text-sm">
            © 2025 Md Shiful Islam. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
