const PartnersSection = () => {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">In Partnership With</h2>
          <p className="text-xl text-primary-foreground/80">
            Brought to you by leading organizations in tech and education
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-20 max-w-4xl mx-auto">
          <div className="text-center">
            <h3 className="text-4xl font-bold text-accent mb-2">Bitnob</h3>
            <p className="text-primary-foreground/70">Financial Innovation</p>
          </div>
          
          <div className="hidden md:block w-px h-20 bg-primary-foreground/20"></div>
          
          <div className="text-center">
            <h3 className="text-4xl font-bold text-accent mb-2">Dada Devs</h3>
            <p className="text-primary-foreground/70">Developer Education</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
