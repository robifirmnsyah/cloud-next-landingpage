import Image from 'next/image';

const sponsors = [
  { 
    name: 'Google', 
    logoUrl: 'https://storage.googleapis.com/cloud-next-bandung/images/google-logo-white.svg', 
    width: 180, 
    height: 60 
  },
  { 
    name: 'FlutterFlow', 
    logoUrl: 'https://storage.googleapis.com/cloud-next-bandung/images/flutterflow-logo-white.svg', 
    width: 240, 
    height: 60 
  },
];

export default function Sponsors() {
  return (
    <section id="sponsors" className="py-16 bg-muted/30">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Valued Sponsors</h2>
          <p className="text-lg text-muted-foreground mt-2">
            This event is made possible by the generous support of our partners.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
          {sponsors.map((sponsor) => (
            <div key={sponsor.name} className="group">
              <Image
                src={sponsor.logoUrl}
                alt={`${sponsor.name} Logo`}
                width={sponsor.width}
                height={sponsor.height}
                className="opacity-70 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300 ease-in-out"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}